# Website QA API (`website-qa-api`)

Stateless, bounded read-only QA audit worker for RozgarTools (`https://www.rozgartools.store/tools/website-bug-finder.html`).

## Architecture
- **No database, no accounts, no persistent report storage.** Reports live only in request RAM and are returned with `Cache-Control: no-store, private, max-age=0`.
- **Separate from Vercel static frontend:** Playwright Chromium requires a containerized/VM runtime with hardened outbound egress controls. Keep the static frontend on Vercel and deploy this worker on an isolated container host (with seccomp/sandbox and public-only egress gateway).

## Local Setup
```bash
cd website-qa-api
npm install
npx playwright install chromium
cp .env.example .env
npm run build
npm test
npm start
```

## Mandatory Production Security Checklist
1. Deploy behind a hardened outbound egress gateway that blocks private, loopback, link-local, and cloud metadata IP ranges (`169.254.169.254`) at the network layer.
2. Run Chromium as non-root (`pwuser`) with sandbox enabled (never `--no-sandbox`).
3. Set `ALLOWED_ORIGINS=https://www.rozgartools.store` and keep `ENABLE_AI=false`.
4. Do not log target URLs, HTML, cookies, or report bodies in application or APM logs.
