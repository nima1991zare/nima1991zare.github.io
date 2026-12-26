/* Simple persistence: notebooks meta in localStorage, heavy media in IndexedDB */
const DB = (() => {
  const LS_KEY = 'smart-notebook-v1';
  const IDB_NAME = 'smart-notebook-media';
  let idb = null;

  function openIDB() {
    return new Promise((resolve) => {
      if (idb) return resolve(idb);
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore('media');
      req.onsuccess = () => { idb = req.result; resolve(idb); };
      req.onerror = () => resolve(null);
    });
  }
  async function putMedia(id, value) {
    const db = await openIDB(); if (!db) return;
    return new Promise((res) => {
      const tx = db.transaction('media', 'readwrite');
      tx.objectStore('media').put(value, id);
      tx.oncomplete = () => res(true); tx.onerror = () => res(false);
    });
  }
  async function getMedia(id) {
    const db = await openIDB(); if (!db) return null;
    return new Promise((res) => {
      const tx = db.transaction('media', 'readonly');
      const q = tx.objectStore('media').get(id);
      q.onsuccess = () => res(q.result || null); q.onerror = () => res(null);
    });
  }
  async function delMedia(id) {
    const db = await openIDB(); if (!db) return;
    const tx = db.transaction('media', 'readwrite'); tx.objectStore('media').delete(id);
  }
  function loadAll() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; }
    catch { return null; }
  }
  function saveAll(data) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(data)); return true; }
    catch (e) { console.warn('storage full', e); return false; }
  }
  const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  return { putMedia, getMedia, delMedia, loadAll, saveAll, uid };
})();
window.DB = DB;
