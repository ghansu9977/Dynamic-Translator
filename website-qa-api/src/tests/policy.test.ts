import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAndCanonicalizeUrl } from '../security/input-policy.js';
import { isPublicIpAddress } from '../security/egress-policy.js';
import { sanitizeEvidenceUrl } from '../security/redaction.js';
import { isAllowedTargetDomain } from '../routes/audit.js';

test('rejects localhost, private IPs, and credentials in URL', () => {
  assert.equal(validateAndCanonicalizeUrl('http://localhost:3000/').ok, false);
  assert.equal(validateAndCanonicalizeUrl('http://127.0.0.1/').ok, false);
  assert.equal(validateAndCanonicalizeUrl('https://user:pass@example.com/').ok, false);
  assert.equal(validateAndCanonicalizeUrl('file:///etc/passwd').ok, false);
  assert.equal(validateAndCanonicalizeUrl('https://example.com/#frag').ok, true);
});

test('blocks non-public IPv4 and IPv6 mapped ranges', () => {
  assert.equal(isPublicIpAddress('127.0.0.1'), false);
  assert.equal(isPublicIpAddress('10.0.0.5'), false);
  assert.equal(isPublicIpAddress('169.254.169.254'), false);
  assert.equal(isPublicIpAddress('::ffff:127.0.0.1'), false);
  assert.equal(isPublicIpAddress('93.184.216.34'), true);
});

test('redacts sensitive query tokens in evidence URLs', () => {
  const out = sanitizeEvidenceUrl('https://example.com/cb?token=secret123&page=2');
  assert.equal(out.includes('secret123'), false);
  assert.equal(out.includes('page=2'), true);
});

test('enforces authorized target domain allowlist when configured', () => {
  const allow = ['rozgartools.store', 'www.rozgartools.store'];
  assert.equal(isAllowedTargetDomain('www.rozgartools.store', allow), true);
  assert.equal(isAllowedTargetDomain('rozgartools.store', allow), true);
  assert.equal(isAllowedTargetDomain('evil.example.com', allow), false);
});

test('trust proxy = 1 resolves single rightmost proxy hop and resists spoofing', async () => {
  const express = (await import('express')).default;
  const rateLimit = (await import('express-rate-limit')).default;
  const app = express();
  app.set('trust proxy', 1);
  app.use('/ip', rateLimit({ windowMs: 60_000, max: 5, standardHeaders: true, legacyHeaders: false }));
  app.get('/ip', (req, res) => res.json({ ip: req.ip }));

  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>(resolve => server.once('listening', () => resolve()));
  const addr = server.address() as { port: number };
  try {
    const res = await fetch(`http://127.0.0.1:${addr.port}/ip`, {
      headers: { 'X-Forwarded-For': '10.0.0.99, 203.0.113.45' }
    });
    assert.equal(res.status, 200);
    const data = (await res.json()) as { ip: string };
    // With trust proxy = 1, Express takes only the last hop (203.0.113.45), ignoring spoofed 10.0.0.99
    assert.equal(data.ip, '203.0.113.45');
  } finally {
    server.close();
  }
});

test('pinned egress proxy blocks CONNECT to metadata IP and localhost', async () => {
  const net = (await import('node:net')).default;
  const { startPinnedEgressProxy } = await import('../security/egress-proxy.js');
  const proxy = await startPinnedEgressProxy();
  const port = Number(new URL(proxy.proxyUrl).port);

  async function sendConnect(target: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const sock = net.connect(port, '127.0.0.1', () => {
        sock.write(`CONNECT ${target} HTTP/1.1\r\nHost: ${target}\r\n\r\n`);
      });
      sock.once('data', chunk => {
        resolve(chunk.toString().split('\r\n')[0]);
        sock.destroy();
      });
      sock.on('error', reject);
    });
  }

  try {
    assert.match(await sendConnect('169.254.169.254:443'), /^HTTP\/1\.1 403/);
    assert.match(await sendConnect('localhost:80'), /^HTTP\/1\.1 403/);
    assert.match(await sendConnect('example.com:22'), /^HTTP\/1\.1 403/);
  } finally {
    await proxy.close();
  }
});

test('per-target rate limiter enforces max audits per origin per minute', async () => {
  const { allowTargetAudit } = await import('../security/target-limiter.js');
  const origin = 'https://target-limit-test.example';
  assert.equal(allowTargetAudit(origin, 2, 1000), true);
  assert.equal(allowTargetAudit(origin, 2, 2000), true);
  assert.equal(allowTargetAudit(origin, 2, 3000), false);
  assert.equal(allowTargetAudit(origin, 2, 65000), true);
});
