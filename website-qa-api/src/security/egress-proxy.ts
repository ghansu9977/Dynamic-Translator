import http from 'node:http';
import net from 'node:net';
import { config } from '../config.js';
import { assertPublicEgressHost, isPublicIpAddress } from './egress-policy.js';

function isForbiddenHostname(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (!h) return true;
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) {
    return true;
  }
  // Reject raw IPv4/IPv6 literals directly
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h) || h.includes(':')) {
    return true;
  }
  return false;
}

async function resolvePinnedPublicIp(hostname: string, port: number): Promise<string> {
  if (config.allowPrivateFixtures && (hostname === '127.0.0.1' || hostname === 'localhost')) {
    return '127.0.0.1';
  }
  if (port !== 80 && port !== 443) {
    throw new Error(`Blocked non-web port ${port}`);
  }
  if (isForbiddenHostname(hostname)) {
    throw new Error(`Blocked forbidden host ${hostname}`);
  }
  const ips = await assertPublicEgressHost(hostname);
  const pinnedIp = ips.find(ip => isPublicIpAddress(ip));
  if (!pinnedIp) {
    throw new Error(`No public IP available for ${hostname}`);
  }
  return pinnedIp;
}

/**
 * Localhost-only HTTP/CONNECT egress proxy for Chromium.
 * Validates DNS A/AAAA records and pins net.connect() directly to the validated public IP
 * to prevent DNS rebinding / TOCTOU bypasses by the browser.
 */
export async function startPinnedEgressProxy(
  bindHost = '127.0.0.1',
  bindPort = 0
): Promise<{ proxyUrl: string; close: () => Promise<void> }> {
  const server = http.createServer(async (req, res) => {
    try {
      if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Method blocked by egress policy');
        return;
      }
      const target = new URL(req.url);
      if (target.protocol !== 'http:') {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Protocol blocked by egress policy');
        return;
      }
      const port = target.port ? Number(target.port) : 80;
      const pinnedIp = await resolvePinnedPublicIp(target.hostname, port);

      const upstream = http.request(
        {
          host: pinnedIp,
          port,
          method: req.method,
          path: target.pathname + target.search,
          headers: { ...req.headers, host: target.host }
        },
        upRes => {
          res.writeHead(upRes.statusCode || 502, upRes.headers);
          upRes.pipe(res);
        }
      );
      upstream.on('error', () => {
        if (!res.headersSent) res.writeHead(502);
        res.end('Upstream error');
      });
      req.pipe(upstream);
    } catch {
      if (!res.headersSent) res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('Blocked by SSRF egress policy');
    }
  });

  server.on('connect', async (req, clientSocket, head) => {
    try {
      const raw = req.url || '';
      const lastColon = raw.lastIndexOf(':');
      const hostname = lastColon > 0 ? raw.slice(0, lastColon) : raw;
      const port = lastColon > 0 ? Number(raw.slice(lastColon + 1)) : 443;

      const pinnedIp = await resolvePinnedPublicIp(hostname, port);
      const serverSocket = net.connect({ host: pinnedIp, port }, () => {
        clientSocket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
        if (head && head.length) serverSocket.write(head);
        serverSocket.pipe(clientSocket);
        clientSocket.pipe(serverSocket);
      });
      serverSocket.on('error', () => clientSocket.destroy());
      clientSocket.on('error', () => serverSocket.destroy());
    } catch {
      clientSocket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
      clientSocket.destroy();
    }
  });

  await new Promise<void>(resolve => server.listen(bindPort, bindHost, () => resolve()));
  const addr = server.address() as { port: number };
  return {
    proxyUrl: `http://${bindHost}:${addr.port}`,
    close: () => new Promise<void>(resolve => server.close(() => resolve()))
  };
}
