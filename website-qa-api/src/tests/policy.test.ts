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
