export function sanitizeEvidenceUrl(raw: string): string {
  try {
    const u = new URL(raw);
    u.username = '';
    u.password = '';
    u.hash = '';
    for (const key of [...u.searchParams.keys()]) {
      if (/token|key|auth|pass|secret|otp|session|sig/i.test(key)) {
        u.searchParams.set(key, '[REDACTED]');
      }
    }
    return u.toString();
  } catch {
    return String(raw || '').slice(0, 300);
  }
}

export function sanitizeText(input: string, maxLen = 400): string {
  return String(input || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}
