/* Main app */
const App = (() => {
  let data = { notebooks: [], activeId: null };
  let saveT = null;

  function dataURLtoBlob(u) {
    const [h, b] = u.split(',');
    const mime = (h.match(/:(.*?);/) || [])[1] || 'image/jpeg';
    const bin = atob(b); const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  function fresh() {
    const id = DB.uid();
    return { id, title: 'جزوه جدید', updatedAt: Date.now(), blocks: [{ id: DB.uid(), type: 'text', text: '' }] };
  }
  function load() {
    const s = DB.loadAll();
    if (s && s.notebooks?.length) data = s;
    else { const n = fresh(); n.title = 'فیزیک ۱ — نمونه'; data = { notebooks: [n], activeId: n.id }; persist(true); }
    if (!data.activeId) data.activeId = data.notebooks[0]?.id;
  }
  function persist(now) {
    document.getElementById('saveState').textContent = '… در حال ذخیره';
    clearTimeout(saveT);
    const run = () => {
      data.notebooks.forEach(n => n.updatedAt = n.updatedAt || Date.now());
      DB.saveAll(data);
      document.getElementById('saveState').textContent = '✓ ذخیره شد (آفلاین)';
    };
    now ? run() : saveT = setTimeout(run, 400);
  }
  const active = () => data.notebooks.find(n => n.id === data.activeId) || data.notebooks[0];

  function renderList() {
    const el = document.getElementById('notebookList'); el.innerHTML = '';
    [...data.notebooks].sort((a, b) => b.updatedAt - a.updatedAt).forEach(n => {
      const d = document.createElement('div');
      d.className = 'nb-item' + (n.id === data.activeId ? ' active' : '');
      d.innerHTML = `<button class="del" title="حذف">✕</button><b></b><small></small>`;
      d.querySelector('b').textContent = n.title || 'بدون نام';
      d.querySelector('small').textContent = n.blocks.length + ' بلوک • ' + new Date(n.updatedAt).toLocaleDateString('fa-IR');
      d.onclick = (e) => { if (e.target.classList.contains('del')) { delNB(n.id); } else { data.activeId = n.id; persist(true); renderAll(); } };
      el.appendChild(d);
    });
  }
  function delNB(id) {
    if (!confirm('این دفتر حذف شود؟')) return;
    const n = data.notebooks.find(x => x.id === id);
    n?.blocks.forEach(b => b.mediaId && DB.delMedia(b.mediaId));
    data.notebooks = data.notebooks.filter(x => x.id !== id);
    if (!data.notebooks.length) data.notebooks.push(fresh());
    data.activeId = data.notebooks[0].id;
    persist(true); renderAll();
  }

  function blockLabel(t) { return { text: '✍️ متن', image: '📷 اسکن تخته', draw: '🖊️ دست‌نویس', voice: '🎙️ صدای استاد', divider: '➖' }[t] || t; }

  async function renderBlocks() {
    const nb = active();
    document.getElementById('notebookTitle').value = nb.title || '';
    const box = document.getElementById('blocks'); box.innerHTML = '';
    document.getElementById('emptyState').style.display = nb.blocks.length ? 'none' : 'block';
    document.getElementById('blockCount').textContent = nb.blocks.length + ' بلوک';
    for (const b of nb.blocks) {
      const card = document.createElement('div');
      card.className = 'block'; card.dataset.id = b.id;
      const head = document.createElement('div');
      head.className = 'block-head';
      head.innerHTML = `<span>${blockLabel(b.type)}</span><span class="grow"></span>`;
      const up = btn('↑', () => move(b.id, -1)), dn = btn('↓', () => move(b.id, 1)), del = btn('حذف', () => remove(b.id));
      head.append(up, dn, del); card.appendChild(head);

      if (b.type === 'text') {
        const t = document.createElement('div');
        t.className = 'text-body'; t.contentEditable = 'true'; t.dir = 'auto';
        t.dataset.ph = 'بنویس… (فارسی، فرمول، نکته استاد)';
        t.innerText = b.text || '';
        t.oninput = () => { b.text = t.innerText; touch(); };
        card.appendChild(t);
      } else if (b.type === 'divider') {
        card.innerHTML += '<hr/>';
      } else if (b.type === 'image' || b.type === 'draw') {
        const zw = document.createElement('div'); zw.className = 'zoom-wrap';
        const im = document.createElement('img');
        im.alt = 'board'; im.loading = 'lazy'; im.textContent = '';
        im.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200"><rect width="100%" height="100%" fill="%23f1f5f9"/><text x="50%" y="50%" text-anchor="middle" fill="%2394a3b8">در حال بارگذاری…</text></svg>';
        zw.appendChild(im); card.appendChild(zw);
        const cap = document.createElement('input');
        cap.className = 'img-cap'; cap.placeholder = 'توضیح…'; cap.value = b.caption || '';
        cap.oninput = () => { b.caption = cap.value; touch(); };
        card.appendChild(cap);
        loadMediaImg(b, im);
      } else if (b.type === 'voice') {
        const t = document.createElement('div');
        t.className = 'text-body transcript'; t.contentEditable = 'true'; t.dir = 'auto';
        t.innerText = b.text || '';
        t.oninput = () => { b.text = t.innerText; touch(); };
        card.appendChild(t);
        if (b.mediaId) {
          const a = document.createElement('audio'); a.controls = true;
          card.appendChild(a);
          DB.getMedia(b.mediaId).then(bl => { if (bl) a.src = URL.createObjectURL(bl); });
        }
      }
      box.appendChild(card);
    }
    renderList();
  }
  async function loadMediaImg(b, im) {
    if (b.data && b.data.startsWith('data:')) { im.src = b.data; return; } // legacy
    if (!b.mediaId) return;
    const v = await DB.getMedia(b.mediaId);
    if (!v) return;
    im.src = v instanceof Blob ? URL.createObjectURL(v) : v;
    im.onclick = () => window.open(im.src, '_blank');
  }
  function btn(t, fn) { const x = document.createElement('button'); x.className = 'mini'; x.textContent = t; x.onclick = fn; return x; }
  function touch() { const nb = active(); nb.updatedAt = Date.now(); persist(false); renderList(); }
  function move(id, d) {
    const nb = active(); const i = nb.blocks.findIndex(b => b.id === id);
    const j = i + d; if (i < 0 || j < 0 || j >= nb.blocks.length) return;
    [nb.blocks[i], nb.blocks[j]] = [nb.blocks[j], nb.blocks[i]];
    touch(); renderBlocks();
  }
  function remove(id) {
    const nb = active();
    const b = nb.blocks.find(x => x.id === id);
    if (b?.mediaId) DB.delMedia(b.mediaId);
    nb.blocks = nb.blocks.filter(x => x.id !== id);
    touch(); renderBlocks();
  }
  async function addBlock(type, payload = {}) {
    const nb = active();
    const b = { id: DB.uid(), type, createdAt: Date.now(), ...payload };
    if (type === 'image' || type === 'draw') {
      // payload.dataURL -> store blob in IDB
      const mid = DB.uid();
      await DB.putMedia(mid, dataURLtoBlob(payload.dataURL));
      b.mediaId = mid; delete b.dataURL;
    }
    if (type === 'voice') {
      // payload: {text, mediaId} mediaId already stored
    }
    nb.blocks.push(b); nb.updatedAt = Date.now();
    persist(true); renderBlocks();
    setTimeout(() => document.querySelector(`.block[data-id="${b.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }

  function openModal(id) { document.getElementById(id).hidden = false; }
  function wire() {
    document.getElementById('newNotebookBtn').onclick = () => {
      const n = fresh(); data.notebooks.push(n); data.activeId = n.id;
      persist(true); renderAll(); document.getElementById('notebookTitle').focus();
    };
    document.getElementById('notebookTitle').oninput = (e) => { active().title = e.target.value; touch(); };
    document.querySelectorAll('[data-add]').forEach(el => el.onclick = () => {
      const k = el.dataset.add;
      if (k === 'text') addBlock('text', { text: '' });
      if (k === 'divider') addBlock('divider', {});
      if (k === 'scan') { Scanner.showStep(1); openModal('scannerModal'); }
      if (k === 'draw') { DrawPad.open(); openModal('drawModal'); }
      if (k === 'voice') openModal('voiceModal');
    });
    document.querySelectorAll('[data-close]').forEach(el => el.onclick = () => document.getElementById(el.dataset.close).hidden = true);
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', (e) => { if (e.target === m) m.hidden = true; }));
    document.getElementById('clearBtn').onclick = () => { if (confirm('همه دفترها پاک شود؟')) { localStorage.clear(); indexedDB.deleteDatabase('smart-notebook-media'); location.reload(); } };
    document.getElementById('exportBtn').onclick = () => window.print();
    const badge = document.getElementById('offlineBadge');
    const net = () => {
      const on = navigator.onLine;
      const txt = badge.querySelector?.('.badge-txt');
      if (txt) txt.textContent = on ? 'آنلاین' : 'آفلاین';
      else badge.textContent = on ? 'آنلاین' : 'آفلاین';
      badge.className = 'badge ' + (on ? 'online' : 'off');
    };
    window.addEventListener('online', net); window.addEventListener('offline', net); net();
  }

  function renderAll() { renderList(); renderBlocks(); }
  function init() {
    load(); wire();
    Scanner.init();
    Scanner.setOnDone(async (dataURL, caption) => { await addBlock('image', { dataURL, caption }); });
    DrawPad.setup();
    DrawPad.setOnSave(async (dataURL) => { await addBlock('draw', { dataURL, caption: '' }); });
    Voice.init();
    Voice.setOnInsert(async ({ text, mediaId }) => { await addBlock('voice', { text, mediaId }); });
    renderAll();
  }
  return { init };
})();
document.addEventListener('DOMContentLoaded', App.init);
