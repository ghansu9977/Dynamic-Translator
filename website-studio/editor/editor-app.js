/**
 * RozgarTools Website Studio — Live Editor & Client Presentation Controller (WS-05/06/07/08)
 */

import { TEMPLATE_REGISTRY, loadTemplateModule } from '../registry/templates-registry.js';
import { normalizeBusinessConfig } from '../schemas/business-config.js';
import { compileWebsite } from '../renderer/site-compiler.js';
import { ALLOWED_FONTS, sanitizeJsonValue, escapeHtml } from '../security/sanitizer.js';
import { compressUploadedImage } from '../utils/image-compressor.js';
import { saveDraft, loadDraft, getDraftIndex } from '../storage/draft-store.js';
import { exportWebsiteZip } from '../export/zip-exporter.js';

const state = {
  templateId: 'medical-modern-01',
  templateModule: null,
  config: null,
  activePage: 'home',
  activeProductId: '',
  viewport: 'desktop',
  presentationMode: false,
  history: [],
  historyIndex: -1,
  draftId: 'draft-default',
  renderTimer: null
};

const els = {};

function cacheDom() {
  els.templateSelect = document.getElementById('ws-template-select');
  els.iframe = document.getElementById('ws-preview-iframe');
  els.previewStage = document.getElementById('ws-preview-stage');
  els.pageSelect = document.getElementById('ws-page-select');
  els.statusBadge = document.getElementById('ws-status-badge');
  els.presentBtn = document.getElementById('ws-present-btn');
  els.exitPresentBtn = document.getElementById('ws-exit-present-btn');
  els.presentBar = document.getElementById('ws-present-bar');
  els.presentBizName = document.getElementById('ws-present-biz-name');
  els.undoBtn = document.getElementById('ws-undo-btn');
  els.redoBtn = document.getElementById('ws-redo-btn');
  els.resetBtn = document.getElementById('ws-reset-btn');
  els.saveDraftBtn = document.getElementById('ws-save-draft-btn');
  els.draftSelect = document.getElementById('ws-draft-select');
  els.exportJsonBtn = document.getElementById('ws-export-json-btn');
  els.importJsonInput = document.getElementById('ws-import-json-input');
  els.exportZipBtn = document.getElementById('ws-export-zip-btn');
  els.productsList = document.getElementById('ws-products-list');
  els.addProductBtn = document.getElementById('ws-add-product-btn');
  els.servicesList = document.getElementById('ws-services-list');
  els.addServiceBtn = document.getElementById('ws-add-service-btn');
  els.sectionsList = document.getElementById('ws-sections-list');
  els.fontHeading = document.getElementById('ws-font-heading');
  els.fontBody = document.getElementById('ws-font-body');
}

function showStatus(msg) {
  if (!els.statusBadge) return;
  els.statusBadge.textContent = msg;
}

function pushHistory(cfg) {
  const snap = JSON.stringify(cfg);
  if (state.history[state.historyIndex] === snap) return;
  state.history = state.history.slice(0, state.historyIndex + 1);
  state.history.push(snap);
  if (state.history.length > 30) state.history.shift();
  state.historyIndex = state.history.length - 1;
  updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
  if (els.undoBtn) els.undoBtn.disabled = state.historyIndex <= 0;
  if (els.redoBtn) els.redoBtn.disabled = state.historyIndex >= state.history.length - 1;
}

function scheduleRender(recordHistory = true) {
  if (recordHistory) pushHistory(state.config);
  clearTimeout(state.renderTimer);
  state.renderTimer = setTimeout(renderPreview, 80);
}

function renderPreview() {
  if (!state.templateModule || !state.config || !els.iframe) return;
  const compiled = compileWebsite(state.templateModule, state.config, {
    mode: 'preview',
    activePage: state.activePage,
    activeProductId: state.activeProductId
  });
  els.iframe.srcdoc = compiled.activeHtml;
  if (els.presentBizName) {
    els.presentBizName.textContent = state.config.identity.businessName || 'Client Demo';
  }
}

function setViewport(vp) {
  state.viewport = vp;
  document.querySelectorAll('[data-ws-vp]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-ws-vp') === vp);
  });
  if (!els.iframe) return;
  if (vp === 'mobile') {
    els.iframe.style.width = '390px';
    els.iframe.style.maxWidth = '100%';
  } else if (vp === 'tablet') {
    els.iframe.style.width = '768px';
    els.iframe.style.maxWidth = '100%';
  } else {
    els.iframe.style.width = '100%';
    els.iframe.style.maxWidth = '100%';
  }
}

function togglePresentationMode(enable) {
  state.presentationMode = enable;
  document.body.classList.toggle('ws-presentation-active', enable);
  if (els.presentBar) els.presentBar.style.display = enable ? 'flex' : 'none';
}

function populateSimpleInputs() {
  const c = state.config;
  document.querySelectorAll('[data-ws-bind]').forEach((input) => {
    const path = input.getAttribute('data-ws-bind').split('.');
    let val = c;
    for (const key of path) {
      val = val ? val[key] : '';
    }
    if (input.type === 'checkbox') {
      input.checked = Boolean(val);
    } else {
      input.value = val ?? '';
    }
  });
}

function renderSectionsToggleList() {
  if (!els.sectionsList) return;
  const labels = {
    announcementBar: 'Top Announcement Bar',
    hero: 'Hero Banner Section',
    categories: 'Categories Grid',
    featuredProducts: 'Featured Products',
    services: 'Store Services',
    offers: 'Promotional Offers',
    about: 'About Us Section',
    hours: 'Working Hours & Map',
    faq: 'FAQ Accordion',
    contact: 'Contact Info'
  };
  els.sectionsList.innerHTML = Object.keys(state.config.sections).map((key) => `
    <label class="ws-toggle-row">
      <span>${escapeHtml(labels[key] || key)}</span>
      <input type="checkbox" data-ws-section="${escapeHtml(key)}" ${state.config.sections[key] ? 'checked' : ''}>
    </label>
  `).join('');

  els.sectionsList.querySelectorAll('[data-ws-section]').forEach((chk) => {
    chk.addEventListener('change', (e) => {
      const k = e.target.getAttribute('data-ws-section');
      state.config.sections[k] = e.target.checked;
      scheduleRender();
    });
  });
}

function renderProductsEditor() {
  if (!els.productsList) return;
  els.productsList.innerHTML = state.config.products.map((p, idx) => `
    <div class="ws-item-card" data-idx="${idx}">
      <div class="ws-item-head">
        <strong>#${idx + 1} ${escapeHtml(p.name)}</strong>
        <div class="ws-item-actions">
          <button type="button" class="ws-mini-btn" data-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="ws-mini-btn" data-act="down" ${idx === state.config.products.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="ws-mini-btn danger" data-act="del">✕</button>
        </div>
      </div>
      <div class="ws-field-grid">
        <input type="text" class="form-control-ws" data-field="name" value="${escapeHtml(p.name)}" placeholder="Product Name">
        <input type="text" class="form-control-ws" data-field="category" value="${escapeHtml(p.category)}" placeholder="Category">
        <input type="number" class="form-control-ws" data-field="price" value="${p.price}" placeholder="MRP">
        <input type="number" class="form-control-ws" data-field="discountPrice" value="${p.discountPrice}" placeholder="Offer Price">
      </div>
      <textarea class="form-control-ws" data-field="description" rows="2" placeholder="Description" style="margin-top:0.4rem;">${escapeHtml(p.description)}</textarea>
      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-top:0.4rem; flex-wrap:wrap;">
        <label class="ws-upload-chip">
          📷 ${p.image ? 'Change Photo' : 'Upload Photo'}
          <input type="file" accept="image/png,image/jpeg,image/webp" data-field="imageUpload" style="display:none;">
        </label>
        <label style="font-size:0.78rem; display:flex; align-items:center; gap:0.35rem;">
          <input type="checkbox" data-field="featured" ${p.featured ? 'checked' : ''}> Featured
        </label>
      </div>
    </div>
  `).join('');

  els.productsList.querySelectorAll('.ws-item-card').forEach((card) => {
    const idx = Number(card.getAttribute('data-idx'));
    card.querySelectorAll('[data-field]').forEach((inp) => {
      const field = inp.getAttribute('data-field');
      if (field === 'imageUpload') {
        inp.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            showStatus('Compressing photo...');
            state.config.products[idx].image = await compressUploadedImage(file, { maxWidth: 700 });
            renderProductsEditor();
            scheduleRender();
            showStatus('Product photo updated');
          } catch (err) {
            alert(err.message);
          }
        });
      } else {
        inp.addEventListener('input', (e) => {
          if (field === 'featured') state.config.products[idx].featured = e.target.checked;
          else if (field === 'price' || field === 'discountPrice') state.config.products[idx][field] = Number(e.target.value) || 0;
          else state.config.products[idx][field] = e.target.value;
          scheduleRender();
        });
      }
    });

    card.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-act');
        const arr = state.config.products;
        if (act === 'del') arr.splice(idx, 1);
        else if (act === 'up' && idx > 0) [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        else if (act === 'down' && idx < arr.length - 1) [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
        renderProductsEditor();
        scheduleRender();
      });
    });
  });
}

function renderServicesEditor() {
  if (!els.servicesList) return;
  els.servicesList.innerHTML = state.config.services.map((s, idx) => `
    <div class="ws-item-card" data-idx="${idx}">
      <div class="ws-item-head">
        <strong>#${idx + 1} ${escapeHtml(s.name)}</strong>
        <button type="button" class="ws-mini-btn danger" data-act="del">✕</button>
      </div>
      <div class="ws-field-grid">
        <input type="text" class="form-control-ws" data-field="name" value="${escapeHtml(s.name)}" placeholder="Service Name">
        <input type="text" class="form-control-ws" data-field="price" value="${escapeHtml(s.price)}" placeholder="Price / Availability">
      </div>
      <textarea class="form-control-ws" data-field="description" rows="2" placeholder="Description" style="margin-top:0.4rem;">${escapeHtml(s.description)}</textarea>
    </div>
  `).join('');

  els.servicesList.querySelectorAll('.ws-item-card').forEach((card) => {
    const idx = Number(card.getAttribute('data-idx'));
    card.querySelectorAll('[data-field]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        state.config.services[idx][inp.getAttribute('data-field')] = e.target.value;
        scheduleRender();
      });
    });
    card.querySelector('[data-act="del"]')?.addEventListener('click', () => {
      state.config.services.splice(idx, 1);
      renderServicesEditor();
      scheduleRender();
    });
  });
}

function refreshDraftDropdown() {
  if (!els.draftSelect) return;
  const drafts = getDraftIndex();
  els.draftSelect.innerHTML = `<option value="">Load Saved Draft (${drafts.length})</option>` +
    drafts.map((d) => `<option value="${escapeHtml(d.draftId)}">${escapeHtml(d.businessName)} (${d.templateId})</option>`).join('');
}

async function loadSelectedTemplate(templateId, customConfig = null) {
  showStatus('Loading template...');
  state.templateId = templateId;
  state.templateModule = await loadTemplateModule(templateId);
  state.config = normalizeBusinessConfig(customConfig || {}, state.templateModule.defaultConfig || {});
  state.activePage = 'home';
  state.history = [];
  state.historyIndex = -1;

  if (els.pageSelect) {
    els.pageSelect.innerHTML = state.config.pages.map((p) => `<option value="${p}">Page: ${p}</option>`).join('');
    els.pageSelect.value = 'home';
  }

  populateSimpleInputs();
  renderSectionsToggleList();
  renderProductsEditor();
  renderServicesEditor();
  pushHistory(state.config);
  renderPreview();
  showStatus('Ready');
}

function bindEvents() {
  // Editor sidebar tabs
  document.querySelectorAll('[data-ws-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      const target = tabBtn.getAttribute('data-ws-tab');
      document.querySelectorAll('[data-ws-tab]').forEach((b) => b.classList.toggle('active', b === tabBtn));
      document.querySelectorAll('[data-ws-pane]').forEach((pane) => {
        pane.style.display = pane.getAttribute('data-ws-pane') === target ? 'block' : 'none';
      });
    });
  });

  // Two-way bound text/color/select inputs
  document.querySelectorAll('[data-ws-bind]').forEach((input) => {
    input.addEventListener('input', (e) => {
      const path = input.getAttribute('data-ws-bind').split('.');
      let obj = state.config;
      for (let i = 0; i < path.length - 1; i++) {
        obj = obj[path[i]];
      }
      obj[path[path.length - 1]] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      scheduleRender();
    });
  });

  // Logo & Hero Banner upload
  document.getElementById('ws-logo-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      state.config.identity.logoDataUrl = await compressUploadedImage(file, { maxWidth: 400 });
      scheduleRender();
      showStatus('Logo uploaded');
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('ws-hero-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      state.config.content.heroBannerUrl = await compressUploadedImage(file, { maxWidth: 1100 });
      scheduleRender();
      showStatus('Hero banner updated');
    } catch (err) {
      alert(err.message);
    }
  });

  // Add Product / Service
  els.addProductBtn?.addEventListener('click', () => {
    state.config.products.push({
      id: `prod-${Date.now()}`,
      name: 'New Product Item',
      description: 'Product description here.',
      image: '',
      category: state.config.categories[0]?.name || 'General',
      price: 499,
      discountPrice: 399,
      inStock: true,
      featured: true
    });
    renderProductsEditor();
    scheduleRender();
  });

  els.addServiceBtn?.addEventListener('click', () => {
    state.config.services.push({
      id: `srv-${Date.now()}`,
      name: 'New Store Service',
      description: 'Service details here.',
      price: 'On Enquiry',
      enquiryText: 'Enquire on WhatsApp'
    });
    renderServicesEditor();
    scheduleRender();
  });

  // Viewport & Page switches
  document.querySelectorAll('[data-ws-vp]').forEach((btn) => {
    btn.addEventListener('click', () => setViewport(btn.getAttribute('data-ws-vp')));
  });

  els.pageSelect?.addEventListener('change', (e) => {
    state.activePage = e.target.value;
    renderPreview();
  });

  // Preview iframe internal page links
  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'WS_NAVIGATE') {
      state.activePage = e.data.page || 'home';
      state.activeProductId = e.data.productId || '';
      if (els.pageSelect && state.config.pages.includes(state.activePage)) {
        els.pageSelect.value = state.activePage;
      }
      renderPreview();
    }
  });

  // Presentation Mode
  els.presentBtn?.addEventListener('click', () => togglePresentationMode(true));
  els.exitPresentBtn?.addEventListener('click', () => togglePresentationMode(false));

  // Undo / Redo / Reset
  els.undoBtn?.addEventListener('click', () => {
    if (state.historyIndex > 0) {
      state.historyIndex--;
      state.config = JSON.parse(state.history[state.historyIndex]);
      populateSimpleInputs();
      renderProductsEditor();
      renderServicesEditor();
      renderPreview();
      updateUndoRedoButtons();
    }
  });

  els.redoBtn?.addEventListener('click', () => {
    if (state.historyIndex < state.history.length - 1) {
      state.historyIndex++;
      state.config = JSON.parse(state.history[state.historyIndex]);
      populateSimpleInputs();
      renderProductsEditor();
      renderServicesEditor();
      renderPreview();
      updateUndoRedoButtons();
    }
  });

  els.resetBtn?.addEventListener('click', () => {
    if (confirm('Reset all edits back to default template data?')) {
      loadSelectedTemplate(state.templateId);
    }
  });

  // Save / Load Draft (IndexedDB + LocalStorage)
  els.saveDraftBtn?.addEventListener('click', async () => {
    try {
      const slug = (state.config.identity.businessName || 'draft').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24);
      const id = `draft-${state.templateId}-${slug}`;
      await saveDraft(id, state.config);
      refreshDraftDropdown();
      showStatus('Draft saved locally');
    } catch (err) {
      alert(err.message);
    }
  });

  els.draftSelect?.addEventListener('change', async (e) => {
    const id = e.target.value;
    if (!id) return;
    const rec = await loadDraft(id);
    if (rec?.config) {
      await loadSelectedTemplate(rec.templateId || state.templateId, rec.config);
      showStatus('Draft loaded');
    }
  });

  // Export / Import JSON
  els.exportJsonBtn?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.templateId}-config.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  els.importJsonInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = sanitizeJsonValue(JSON.parse(text));
      await loadSelectedTemplate(parsed.templateId || state.templateId, parsed);
      showStatus('Config imported');
    } catch (_) {
      alert('Invalid JSON configuration file.');
    }
  });

  // Download Standalone ZIP
  els.exportZipBtn?.addEventListener('click', async () => {
    try {
      els.exportZipBtn.disabled = true;
      showStatus('Building standalone ZIP...');
      await exportWebsiteZip(state.templateModule, state.config);
      showStatus('ZIP downloaded!');
    } catch (err) {
      alert(`Export failed: ${err.message}`);
      showStatus('Export error');
    } finally {
      els.exportZipBtn.disabled = false;
    }
  });

  els.templateSelect?.addEventListener('change', (e) => {
    loadSelectedTemplate(e.target.value);
  });
}

async function init() {
  cacheDom();

  // Populate font dropdowns from allowlist
  const fontOpts = Array.from(ALLOWED_FONTS).map((f) => `<option value="${f}">${f}</option>`).join('');
  if (els.fontHeading) els.fontHeading.innerHTML = fontOpts;
  if (els.fontBody) els.fontBody.innerHTML = fontOpts;

  // Populate template dropdown from registry
  if (els.templateSelect) {
    els.templateSelect.innerHTML = TEMPLATE_REGISTRY.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${escapeHtml(t.categorySlug)})</option>`).join('');
  }

  refreshDraftDropdown();
  bindEvents();

  const params = new URLSearchParams(window.location.search);
  const hashTpl = (window.location.hash || '').replace(/^#/, '').trim();
  const reqTpl = params.get('template') || hashTpl;
  const initialTpl = TEMPLATE_REGISTRY.some((t) => t.id === reqTpl) ? reqTpl : 'medical-modern-01';
  if (els.templateSelect) els.templateSelect.value = initialTpl;

  await loadSelectedTemplate(initialTpl);
  if (params.get('mode') === 'present') {
    togglePresentationMode(true);
  }
}

document.addEventListener('DOMContentLoaded', init);
