/* Handwriting / shapes canvas */
const DrawPad = (() => {
  let cv, ctx, mode = 'pen', color = '#1e1b4b', size = 3;
  let drawing = false, start = null, snapshot = null, undoStack = [];
  let onSave = null;

  function setup() {
    cv = document.getElementById('drawCanvas');
    ctx = cv.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    document.querySelectorAll('#drawModeSeg button').forEach(b => b.onclick = () => {
      document.querySelectorAll('#drawModeSeg button').forEach(x => x.classList.remove('on'));
      b.classList.add('on'); mode = b.dataset.m;
    });
    document.getElementById('penColor').oninput = e => color = e.target.value;
    document.getElementById('penSize').oninput = e => size = +e.target.value;
    document.getElementById('undoDrawBtn').onclick = undo;
    document.getElementById('clearDrawBtn').onclick = () => { push(); ctx.clearRect(0, 0, cv.width, cv.height); paintBg(); };
    document.getElementById('saveDrawBtn').onclick = () => {
      const url = cv.toDataURL('image/png');
      if (onSave) onSave(url);
      document.getElementById('drawModal').hidden = true;
    };
  }
  function resize() {
    const wrap = cv.parentElement;
    const w = Math.max(300, wrap.clientWidth - 2);
    const h = Math.min(520, Math.max(320, window.innerHeight * .5));
    const tmp = document.createElement('canvas');
    tmp.width = cv.width; tmp.height = cv.height;
    if (cv.width) tmp.getContext('2d').drawImage(cv, 0, 0);
    cv.width = w * 2; cv.height = h * 2; // 2x for sharp lines
    cv.style.height = h + 'px';
    ctx = cv.getContext('2d'); ctx.scale(1, 1);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    paintBg();
    if (tmp.width) ctx.drawImage(tmp, 0, 0, cv.width, cv.height);
  }
  function paintBg() {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
    // faint notebook lines
    ctx.strokeStyle = '#eef2ff'; ctx.lineWidth = 1;
    for (let y = 60; y < cv.height; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cv.width, y); ctx.stroke(); }
  }
  function push() {
    try { undoStack.push(ctx.getImageData(0, 0, cv.width, cv.height)); if (undoStack.length > 25) undoStack.shift(); } catch {}
  }
  function undo() { const s = undoStack.pop(); if (s) ctx.putImageData(s, 0, 0); }
  function pos(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) };
  }
  function style(highlight = false) {
    ctx.strokeStyle = mode === 'eraser' ? '#ffffff' : color;
    ctx.fillStyle = mode === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = (mode === 'eraser' ? size * 4 : size * 2) * (highlight ? 3 : 1);
    ctx.globalAlpha = mode === 'highlight' ? .35 : 1;
    ctx.lineCap = 'round';
  }
  function down(e) {
    if (document.getElementById('drawModal').hidden) return;
    e.preventDefault(); push();
    drawing = true; start = pos(e); snapshot = ctx.getImageData(0, 0, cv.width, cv.height);
    if (mode === 'pen' || mode === 'highlight' || mode === 'eraser') { style(mode === 'highlight'); ctx.beginPath(); ctx.moveTo(start.x, start.y); }
    cv.setPointerCapture?.(e.pointerId);
  }
  function move(e) {
    if (!drawing) return; e.preventDefault();
    const p = pos(e);
    if (mode === 'pen' || mode === 'highlight' || mode === 'eraser') {
      style(mode === 'highlight'); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.x, p.y);
    } else {
      ctx.putImageData(snapshot, 0, 0); style();
      ctx.beginPath();
      if (mode === 'line') { ctx.moveTo(start.x, start.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
      if (mode === 'rect') { ctx.strokeRect(start.x, start.y, p.x - start.x, p.y - start.y); }
      if (mode === 'circle') { ctx.ellipse((start.x + p.x) / 2, (start.y + p.y) / 2, Math.abs(p.x - start.x) / 2, Math.abs(p.y - start.y) / 2, 0, 0, 7); ctx.stroke(); }
      if (mode === 'arrow') {
        ctx.moveTo(start.x, start.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        const a = Math.atan2(p.y - start.y, p.x - start.x), s = 24;
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - s * Math.cos(a - .4), p.y - s * Math.sin(a - .4));
        ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - s * Math.cos(a + .4), p.y - s * Math.sin(a + .4)); ctx.stroke();
      }
    }
  }
  function up() { drawing = false; ctx.globalAlpha = 1; ctx.beginPath(); }
  function open() { resize(); }
  return { setup, open, setOnSave: (fn) => onSave = fn };
})();
window.DrawPad = DrawPad;
