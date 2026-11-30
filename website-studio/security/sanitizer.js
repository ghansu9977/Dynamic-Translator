/**
 * RozgarTools Website Studio — Security & Sanitization Guards (WS-03)
 * Protects against XSS, HTML/CSS injection, unsafe URLs, prototype pollution,
 * ZIP path traversal, and malicious SVG/oversized uploads.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;'
};

export const ALLOWED_FONTS = new Set([
  'Inter',
  'Outfit',
  'Poppins',
  'Roboto',
  'Plus Jakarta Sans',
  'DM Sans',
  'Playfair Display',
  'Merriweather',
  'Lora',
  'Cinzel'
]);

const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'tel:', 'mailto:']);
const ALLOWED_IMAGE_MIME = new Set(['image/png', 'image/jpeg', 'image/webp']);
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Escape untrusted user text for safe HTML interpolation.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Validate hex color (#RGB or #RRGGBB) with safe fallback.
 * Prevents CSS injection via color fields.
 * @param {unknown} color
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeHexColor(color, fallback = '#0f766e') {
  const str = String(color || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(str) || /^#[0-9a-fA-F]{3}$/.test(str)) {
    return str;
  }
  return fallback;
}

/**
 * Validate font family against strict allowlist.
 * @param {unknown} font
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeFont(font, fallback = 'Inter') {
  const str = String(font || '').trim();
  return ALLOWED_FONTS.has(str) ? str : fallback;
}

/**
 * Validate border radius token.
 * @param {unknown} radius
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeBorderRadius(radius, fallback = '10px') {
  const str = String(radius || '').trim();
  if (/^\d{1,2}px$/.test(str)) return str;
  return fallback;
}

/**
 * Validate external/action URLs against safe protocol allowlist.
 * Blocks javascript:, data:text/html, vbscript:, etc.
 * @param {unknown} url
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeUrl(url, fallback = '#') {
  const raw = String(url || '').trim();
  if (!raw) return fallback;
  if (raw.startsWith('#') || (raw.startsWith('/') && !raw.startsWith('//'))) {
    return raw;
  }
  try {
    const parsed = new URL(raw, 'https://example.com');
    if (ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return raw;
    }
  } catch (_) {
    return fallback;
  }
  return fallback;
}

/**
 * Validate image source (relative studio assets, blob URLs, or safe raster data URLs).
 * Explicitly blocks image/svg+xml data URLs to prevent script execution.
 * @param {unknown} src
 * @returns {string}
 */
export function sanitizeImageSrc(src) {
  const raw = String(src || '').trim();
  if (!raw) return '';
  if (raw.startsWith('blob:') || raw.startsWith('asset://')) return raw;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(raw)) {
    return raw;
  }
  if (/^(\.\.?\/|\/)?[a-zA-Z0-9_.\-/]+\.(png|jpe?g|webp|svg)$/i.test(raw) && !raw.includes('..//')) {
    return raw;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return raw;
  } catch (_) {
    return '';
  }
  return '';
}

/**
 * Sanitize filenames for ZIP export (prevents path traversal).
 * @param {unknown} name
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeFilename(name, fallback = 'file.png') {
  const base = String(name || '').split(/[/\\]/).pop() || '';
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, '-').replace(/^\.+/, '');
  return cleaned || fallback;
}

/**
 * Validate uploaded image File object (blocks SVG and oversized files).
 * @param {File} file
 * @param {number} maxBytes
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateImageUpload(file, maxBytes = 5 * 1024 * 1024) {
  if (!file) return { valid: false, error: 'No file selected.' };
  if (!ALLOWED_IMAGE_MIME.has(file.type)) {
    return { valid: false, error: 'Only PNG, JPG, and WEBP images are allowed (SVG is blocked for security).' };
  }
  if (file.size > maxBytes) {
    return { valid: false, error: `Image exceeds ${Math.round(maxBytes / (1024 * 1024))}MB limit.` };
  }
  return { valid: true };
}

/**
 * Strip prototype-pollution keys (__proto__, constructor, prototype) from untrusted JSON objects.
 * @param {unknown} input
 * @param {number} [depth]
 * @returns {any}
 */
export function sanitizeJsonValue(input, depth = 0) {
  if (depth > 10) return null;
  if (input === null || typeof input === 'string' || typeof input === 'number' || typeof input === 'boolean') {
    return input;
  }
  if (Array.isArray(input)) {
    return input.slice(0, 200).map((item) => sanitizeJsonValue(item, depth + 1));
  }
  if (typeof input === 'object') {
    const clean = {};
    for (const key of Object.keys(input)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      clean[key] = sanitizeJsonValue(input[key], depth + 1);
    }
    return clean;
  }
  return null;
}

/**
 * Build a safe WhatsApp wa.me enquiry URL.
 * @param {unknown} phone
 * @param {unknown} message
 * @returns {string}
 */
export function buildWhatsAppUrl(phone, message = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  const text = encodeURIComponent(String(message || '').slice(0, 300));
  return `https://wa.me/${digits}${text ? `?text=${text}` : ''}`;
}
