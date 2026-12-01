/**
 * Image to PDF Converter Logic
 * 100% Client-side image-to-PDF conversion with multi-image support, reordering, and A4 page layout options.
 */

document.addEventListener('DOMContentLoaded', () => {
  initImageToPdf();
});

function initImageToPdf() {
  const dropZone = document.getElementById('pdf-dropzone');
  const fileInput = document.getElementById('pdf-file-input');
  const browseBtn = document.getElementById('pdf-browse-btn');
  const imageListElem = document.getElementById('pdf-images-list');
  const generateBtn = document.getElementById('generate-pdf-btn');
  const clearBtn = document.getElementById('clear-all-images-btn');
  const orientationSelect = document.getElementById('pdf-orientation');
  const pageSizeSelect = document.getElementById('pdf-page-size');
  const marginSelect = document.getElementById('pdf-margin');
  const qualitySelect = document.getElementById('pdf-quality');
  const filenameInput = document.getElementById('pdf-filename');
  const imageCountBadge = document.getElementById('uploaded-count-badge');

  let uploadedImages = []; // Array of { id, file, dataUrl, name }

  if (browseBtn && fileInput) {
    browseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });
  }

  if (dropZone && fileInput) {
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
      if (e.dataTransfer.files) {
        handleFiles(Array.from(e.dataTransfer.files));
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files) {
        handleFiles(Array.from(e.target.files));
      }
    });
  }

  function handleFiles(files) {
    const validImageFiles = files.filter(f => f.type.startsWith('image/'));
    if (validImageFiles.length === 0) {
      alert('Please select valid image files (JPG, PNG, WEBP).');
      return;
    }

    validImageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        uploadedImages.push({
          id: 'img_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
          file: file,
          dataUrl: e.target.result,
          name: file.name
        });
        renderImagesList();
      };
      reader.readAsDataURL(file);
    });
  }

  function renderImagesList() {
    if (!imageListElem) return;
    imageListElem.innerHTML = '';

    if (imageCountBadge) {
      imageCountBadge.textContent = `${uploadedImages.length} image(s) added`;
    }

    if (generateBtn) {
      generateBtn.disabled = uploadedImages.length === 0;
    }

    if (uploadedImages.length === 0) {
      imageListElem.innerHTML = `
        <div style="text-align: center; color: var(--text-dim); padding: 2rem;">
          No images selected yet. Please upload images above.
        </div>
      `;
      return;
    }

    uploadedImages.forEach((imgObj, index) => {
      const item = document.createElement('div');
      item.className = 'glass-card';
      item.style.padding = '0.75rem 1rem';
      item.style.display = 'flex';
      item.style.alignItems = 'center';
      item.style.justifyContent = 'space-between';
      item.style.marginBottom = '0.75rem';

      const safeName = escapeHtml(imgObj.name);
      item.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem; overflow: hidden;">
          <span style="font-weight: 700; color: var(--primary); min-width: 24px;">#${index + 1}</span>
          <img src="${imgObj.dataUrl}" style="width: 50px; height: 50px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border);" alt="${safeName}" />
          <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 240px;">
            <div style="font-weight: 600; font-size: 0.9rem;">${safeName}</div>
            <div style="font-size: 0.75rem; color: var(--text-dim);">${(imgObj.file.size / 1024).toFixed(1)} KB</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="moveImageUp(${index})" ${index === 0 ? 'disabled' : ''} title="Move Up">↑</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="moveImageDown(${index})" ${index === uploadedImages.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
          <button type="button" class="btn btn-sm" style="background: rgba(244, 63, 94, 0.15); color: var(--accent-rose); border: 1px solid rgba(244, 63, 94, 0.3);" onclick="removeImage(${index})" title="Remove">✕</button>
        </div>
      `;
      imageListElem.appendChild(item);
    });
  }

  // Global window functions for inline onclick handlers
  window.moveImageUp = (idx) => {
    if (idx > 0) {
      const temp = uploadedImages[idx];
      uploadedImages[idx] = uploadedImages[idx - 1];
      uploadedImages[idx - 1] = temp;
      renderImagesList();
    }
  };

  window.moveImageDown = (idx) => {
    if (idx < uploadedImages.length - 1) {
      const temp = uploadedImages[idx];
      uploadedImages[idx] = uploadedImages[idx + 1];
      uploadedImages[idx + 1] = temp;
      renderImagesList();
    }
  };

  window.removeImage = (idx) => {
    uploadedImages.splice(idx, 1);
    renderImagesList();
  };

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      uploadedImages = [];
      renderImagesList();
    });
  }

  // Generate PDF via jsPDF
  if (generateBtn) {
    generateBtn.addEventListener('click', async () => {
      if (uploadedImages.length === 0) return;

      generateBtn.disabled = true;
      generateBtn.textContent = '⏳ Generating PDF...';

      try {
        const { jsPDF } = window.jspdf;
        const orientation = orientationSelect ? orientationSelect.value : 'portrait';
        const pageSizeMode = pageSizeSelect ? pageSizeSelect.value : 'a4';
        const marginMm = marginSelect ? parseInt(marginSelect.value, 10) : 10;
        const jpegQuality = qualitySelect ? parseFloat(qualitySelect.value) : 0.75;
        const maxDim = jpegQuality >= 0.9 ? 2400 : (jpegQuality >= 0.7 ? 1750 : 1250);

        let doc = null;

        for (let i = 0; i < uploadedImages.length; i++) {
          const imgElem = await loadImage(uploadedImages[i].dataUrl);
          const normalizedJpeg = renderCompressedJpeg(imgElem, maxDim, jpegQuality);
          const imgRatio = imgElem.width / imgElem.height;

          let pageWidth;
          let pageHeight;
          let pageFormat = pageSizeMode === 'letter' ? 'letter' : 'a4';
          let pageOrient = orientation;

          if (pageSizeMode === 'fit') {
            // Convert pixel dimensions to mm (at 96 DPI approx, capped reasonably)
            const pxToMm = 25.4 / 96;
            const imgWmm = Math.max(40, imgElem.width * pxToMm);
            const imgHmm = Math.max(40, imgElem.height * pxToMm);
            pageWidth = imgWmm + (marginMm * 2);
            pageHeight = imgHmm + (marginMm * 2);
            pageFormat = [pageWidth, pageHeight];
            pageOrient = pageWidth >= pageHeight ? 'landscape' : 'portrait';
          } else {
            const baseW = pageSizeMode === 'letter' ? 215.9 : 210;
            const baseH = pageSizeMode === 'letter' ? 279.4 : 297;
            pageWidth = orientation === 'portrait' ? baseW : baseH;
            pageHeight = orientation === 'portrait' ? baseH : baseW;
          }

          if (!doc) {
            doc = new jsPDF({
              orientation: pageOrient,
              unit: 'mm',
              format: pageFormat,
              compress: true
            });
          } else {
            doc.addPage(pageFormat, pageOrient);
          }

          const maxContentWidth = Math.max(10, pageWidth - (marginMm * 2));
          const maxContentHeight = Math.max(10, pageHeight - (marginMm * 2));

          let drawWidth = maxContentWidth;
          let drawHeight = maxContentWidth / imgRatio;

          if (drawHeight > maxContentHeight) {
            drawHeight = maxContentHeight;
            drawWidth = maxContentHeight * imgRatio;
          }

          const posX = marginMm + ((maxContentWidth - drawWidth) / 2);
          const posY = marginMm + ((maxContentHeight - drawHeight) / 2);

          doc.addImage(normalizedJpeg, 'JPEG', posX, posY, drawWidth, drawHeight, undefined, 'FAST');
        }

        let rawName = filenameInput && filenameInput.value ? filenameInput.value.trim() : 'rozgartools_images.pdf';
        rawName = rawName.replace(/[<>:"/\\|?*]+/g, '_');
        if (!rawName.toLowerCase().endsWith('.pdf')) {
          rawName += '.pdf';
        }

        doc.save(rawName);

        if (window.showToast) {
          window.showToast('📄 PDF downloaded successfully!');
        }
      } catch (err) {
        console.error('PDF Generation Error:', err);
        alert('Error generating PDF. Please try again.');
      } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = '📄 Download Combined PDF';
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderCompressedJpeg(imgElem, maxDim, quality) {
    let targetW = imgElem.naturalWidth || imgElem.width;
    let targetH = imgElem.naturalHeight || imgElem.height;

    if (targetW > maxDim || targetH > maxDim) {
      if (targetW >= targetH) {
        targetH = Math.round((targetH * maxDim) / targetW);
        targetW = maxDim;
      } else {
        targetW = Math.round((targetW * maxDim) / targetH);
        targetH = maxDim;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    // White background prevents transparent PNG/WebP from turning black in JPEG
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(imgElem, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', quality);
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }
}
