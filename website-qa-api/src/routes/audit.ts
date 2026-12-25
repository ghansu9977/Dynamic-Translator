import crypto from 'node:crypto';
import { Router } from 'express';
import { config } from '../config.js';
import { AuditRequestSchema } from '../schemas/audit.schema.js';
import { validateAndCanonicalizeUrl } from '../security/input-policy.js';
import { verifyTurnstileToken } from '../security/turnstile.js';
import { allowTargetAudit } from '../security/target-limiter.js';
import { runBoundedAudit } from '../engine/runner.js';

export const auditRouter = Router();
let activeJobs = 0;

function setNoStoreHeaders(res: any) {
  res.setHeader('Cache-Control', 'no-store, private, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

function safeTokenEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isAllowedTargetDomain(hostname: string, allowlist = config.allowedTargetDomains): boolean {
  if (!allowlist.length) return true;
  const host = hostname.toLowerCase();
  return allowlist.some(d => host === d || host.endsWith('.' + d));
}

auditRouter.get('/healthz', (_req, res) => {
  setNoStoreHeaders(res);
  res.status(200).json({ ok: true });
});

auditRouter.post('/v1/audit', async (req, res) => {
  setNoStoreHeaders(res);

  if (config.requireAuthToken) {
    if (!config.qaApiToken) {
      return res.status(503).json({ error: 'Audit service auth token is not configured.' });
    }
    const authHeader = String(req.headers.authorization || '');
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const xToken = String(req.headers['x-qa-token'] || '').trim();
    const provided = bearer || xToken;
    if (!provided || !safeTokenEquals(provided, config.qaApiToken)) {
      return res.status(401).json({ error: 'Unauthorized: valid testing token required.' });
    }
  }

  const parsed = AuditRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid audit request payload.' });
  }

  if (config.requireTurnstile) {
    const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken, req.ip);
    if (!turnstileOk) {
      return res.status(403).json({ error: 'Bot verification (Turnstile) failed. Please retry.' });
    }
  }

  const urlCheck = validateAndCanonicalizeUrl(parsed.data.url);
  if (!urlCheck.ok) {
    return res.status(403).json({ error: urlCheck.reason });
  }

  if (config.auditMode === 'restricted' && !isAllowedTargetDomain(urlCheck.url.hostname)) {
    return res.status(403).json({ error: 'Target domain is not in the authorized testing allowlist.' });
  }

  if (!allowTargetAudit(urlCheck.url.origin, config.perTargetMaxPerMin)) {
    return res.status(429).json({ error: 'Too many audits for this target domain. Please wait a minute.' });
  }

  if (activeJobs >= config.maxConcurrentJobs) {
    return res.status(503).json({ error: 'Audit worker busy. Please retry shortly.' });
  }

  activeJobs++;
  const abortController = new AbortController();
  const deadline = setTimeout(() => abortController.abort(), config.maxJobMs);
  req.on('close', () => abortController.abort());

  try {
    const cleanPayload = { ...parsed.data, url: urlCheck.url.toString() };
    let report: unknown;

    if (config.workerUrl) {
      const workerResp = await fetch(`${config.workerUrl.replace(/\/+$/, '')}/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanPayload),
        signal: abortController.signal
      });
      if (!workerResp.ok) {
        return res.status(workerResp.status === 503 ? 503 : 502).json({ error: 'Isolated worker could not complete audit.' });
      }
      report = await workerResp.json();
    } else {
      report = await runBoundedAudit(cleanPayload, abortController.signal);
    }
    return res.status(200).json(report);
  } catch (err: any) {
    if (abortController.signal.aborted) {
      return res.status(504).json({ error: 'Audit deadline exceeded before completion.' });
    }
    if (err?.message?.includes('Blocked non-public')) {
      return res.status(403).json({ error: 'Target destination is blocked by security policy.' });
    }
    return res.status(500).json({ error: 'Audit could not complete.' });
  } finally {
    clearTimeout(deadline);
    activeJobs = Math.max(0, activeJobs - 1);
  }
});
