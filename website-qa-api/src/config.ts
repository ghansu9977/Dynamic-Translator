export const config = {
  port: Number(process.env.PORT || 8080),
  workerPort: Number(process.env.WORKER_PORT || 8081),
  egressProxyPort: Number(process.env.EGRESS_PROXY_PORT || 3128),
  host: '0.0.0.0',
  auditMode: (process.env.AUDIT_MODE === 'secure_dynamic' ? 'secure_dynamic' : 'restricted') as 'restricted' | 'secure_dynamic',
  allowedOrigins: (process.env.ALLOWED_ORIGINS || 'https://www.rozgartools.store')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean),
  allowedTargetDomains: (process.env.ALLOWED_TARGET_DOMAINS || 'rozgartools.store,www.rozgartools.store')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean),
  requireAuthToken: process.env.REQUIRE_AUTH_TOKEN !== 'false',
  qaApiToken: process.env.QA_API_TOKEN || '',
  requireTurnstile: process.env.REQUIRE_TURNSTILE === 'true',
  turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY || '',
  workerUrl: process.env.WORKER_URL || '',
  externalEgressProxyUrl: process.env.EXTERNAL_EGRESS_PROXY_URL || '',
  maxPagesQuick: Number(process.env.MAX_PAGES_QUICK || 1),
  maxPagesStandard: Math.min(Number(process.env.MAX_PAGES_STANDARD || 3), Number(process.env.MAX_PAGES_HARD_CEILING || 5)),
  maxPagesHardCeiling: Number(process.env.MAX_PAGES_HARD_CEILING || 5),
  maxJobMs: Number(process.env.MAX_JOB_MS || 85000),
  maxConcurrentJobs: Number(process.env.MAX_CONCURRENT_JOBS || 1),
  perTargetMaxPerMin: Number(process.env.PER_TARGET_MAX_PER_MIN || 3),
  navTimeoutMs: Number(process.env.NAV_TIMEOUT_MS || 15000),
  maxLinksPerAudit: Number(process.env.MAX_LINKS_PER_AUDIT || 30),
  maxNetworkRequests: Number(process.env.MAX_NETWORK_REQUESTS || 200),
  enableLighthouse: process.env.ENABLE_LIGHTHOUSE === 'true',
  enableAi: false,
  allowPrivateFixtures: process.env.ALLOW_PRIVATE_FIXTURES === 'true'
};
