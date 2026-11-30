/**
 * RozgarTools Website Studio — Local Draft Storage (WS-07)
 * Uses IndexedDB for full BusinessConfig drafts (including compressed images)
 * and LocalStorage only for lightweight draft index metadata.
 */

import { sanitizeJsonValue } from '../security/sanitizer.js';

const DB_NAME = 'rozgar_website_studio_db';
const DB_VERSION = 1;
const STORE_DRAFTS = 'drafts';
const LS_INDEX_KEY = 'rozgar_ws_draft_index';

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      return reject(new Error('IndexedDB is not supported in this browser.'));
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_DRAFTS)) {
        db.createObjectStore(STORE_DRAFTS, { keyPath: 'draftId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB.'));
  });
}

export function getDraftIndex() {
  try {
    const raw = localStorage.getItem(LS_INDEX_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveDraftIndex(list) {
  try {
    localStorage.setItem(LS_INDEX_KEY, JSON.stringify(list.slice(0, 30)));
  } catch (_) {
    // Ignore quota errors on lightweight index
  }
}

export async function saveDraft(draftId, config) {
  const cleanConfig = sanitizeJsonValue(config);
  const now = new Date().toISOString();
  const record = {
    draftId,
    templateId: cleanConfig.templateId,
    businessName: cleanConfig.identity?.businessName || 'Untitled Business',
    updatedAt: now,
    config: cleanConfig
  };

  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_DRAFTS, 'readwrite');
    tx.objectStore(STORE_DRAFTS).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Failed to save draft.'));
  });

  const index = getDraftIndex().filter((d) => d.draftId !== draftId);
  index.unshift({
    draftId,
    templateId: record.templateId,
    businessName: record.businessName,
    updatedAt: now
  });
  saveDraftIndex(index);
  return record;
}

export async function loadDraft(draftId) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_DRAFTS, 'readonly');
    const req = tx.objectStore(STORE_DRAFTS).get(draftId);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error || new Error('Failed to load draft.'));
  });
}

export async function deleteDraft(draftId) {
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_DRAFTS, 'readwrite');
    tx.objectStore(STORE_DRAFTS).delete(draftId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  saveDraftIndex(getDraftIndex().filter((d) => d.draftId !== draftId));
}
