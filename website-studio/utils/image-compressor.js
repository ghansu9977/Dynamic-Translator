/**
 * RozgarTools Website Studio — Client-Side Image Compressor (WS-07)
 * Validates raster uploads (PNG/JPG/WEBP only, blocks SVG) and compresses via Canvas.
 */

import { validateImageUpload } from '../security/sanitizer.js';

/**
 * Compress a user-uploaded image File into a safe raster Data URL.
 * @param {File} file
 * @param {object} [opts]
 * @param {number} [opts.maxWidth=1000]
 * @param {number} [opts.quality=0.82]
 * @returns {Promise<string>}
 */
export async function compressUploadedImage(file, { maxWidth = 1000, quality = 0.82 } = {}) {
  const check = validateImageUpload(file);
  if (!check.valid) {
    throw new Error(check.error);
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode image file.'));
      el.src = objectUrl;
    });

    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);

    const outMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    return canvas.toDataURL(outMime, quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
