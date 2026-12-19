/* Board scanner: 4-corner perspective fix (pure JS, offline) + enhancement.
   Keeps shapes/circuits sharp: high-res inverse warp with bilinear sampling. */
const Scanner = (() => {
  let img = null; // HTMLImageElement (full res)
  let corners = []; // [{x,y} 0..1] order: TL, TR, BR, BL
  let canvas, ctx, activeIdx = -1;
  let onDone = null;

  function fitDraw() {
    if (!img) return;
    const maxW = 1000;
    const scale = Math.min(1, maxW / img.naturalWidth);
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    drawHandles();
  }
  function toPx(p) { return { x: p.x * canvas.width, y: p.y * canvas.height }; }
  function drawHandles() {
    if (!img) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    // quad lines
    ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3;
    ctx.beginPath();
    corners.forEach((c, i) => { const p = toPx(c); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
    ctx.closePath(); ctx.stroke();
    // shade outside
    corners.forEach((c, i) => {
      const p = toPx(c);
      ctx.fillStyle = i === activeIdx ? '#facc15' : '#4f46e5';
      ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Tahoma';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), p.x, p.y);
    });
  }
  function hitTest(mx, my) {
    let best = -1, bd = 1e9;
    corners.forEach((c, i) => {
      const p = toPx(c);
      const d = (p.x - mx) ** 2 + (p.y - my) ** 2;
      if (d < bd) { bd = d; best = i; }
    });
    return Math.sqrt(bd) < 40 ? best : -1;
  }
  function bind() {
    canvas = document.getElementById('scanCanvas');
    ctx = canvas.getContext('2d');
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: (t.clientX - r.left) * (canvas.width / r.width), y: (t.clientY - r.top) * (canvas.height / r.height) };
    };
    const down = (e) => { e.preventDefault(); const p = pos(e); activeIdx = hitTest(p.x, p.y); };
    const move = (e) => {
      if (activeIdx < 0) return; e.preventDefault();
      const p = pos(e);
      corners[activeIdx] = { x: Math.min(.999, Math.max(.001, p.x / canvas.width)), y: Math.min(.999, Math.max(.001, p.y / canvas.height)) };
      drawHandles();
    };
    const up = () => { activeIdx = -1; };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    canvas.addEventListener('touchstart', down, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
  }

  function loadFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => { img = im; corners = [{ x: .06, y: .06 }, { x: .94, y: .06 }, { x: .94, y: .94 }, { x: .06, y: .94 }]; fitDraw(); showStep(2); resolve(true); };
      im.onerror = reject; im.src = url;
    });
  }

  function showStep(n) {
    document.getElementById('scanStep1').hidden = n !== 1;
    document.getElementById('scanStep2').hidden = n !== 2;
    document.getElementById('scanStep3').hidden = n !== 3;
    document.querySelectorAll('.scan-steps .step').forEach(s => s.classList.toggle('active', +s.dataset.s === n));
  }

  // --- homography ---
  function homography(src, dst) {
    // solve Ah=b (8x8)
    const A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const { x: x, y: y } = src[i], { x: u, y: v } = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    const h = solve(A, b); h.push(1);
    return [h.slice(0, 3), h.slice(3, 6), h.slice(6, 9)];
  }
  function solve(A, b) {
    const n = 8;
    const M = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      const d = M[c][c] || 1e-9;
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = M[r][c] / d;
        for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
      }
    }
    return M.map((r, i) => r[n] / (M[i][i] || 1e-9));
  }
  function invert3(m) {
    const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2];
    const A = e * i - f * h, B = f * g - d * i, C = d * h - e * g;
    const det = a * A + b * B + c * C; const id = 1 / (det || 1e-9);
    return [[A * id, (c * h - b * i) * id, (b * f - c * e) * id], [B * id, (a * i - c * g) * id, (c * d - a * f) * id], [C * id, (b * g - a * h) * id, (a * e - b * d) * id]];
  }

  function warp(highRes) {
    // source pixels
    const sw = img.naturalWidth, sh = img.naturalHeight;
    const srcC = document.createElement('canvas'); srcC.width = sw; srcC.height = sh;
    srcC.getContext('2d').drawImage(img, 0, 0);
    const srcData = srcC.getContext('2d').getImageData(0, 0, sw, sh).data;
    const src = corners.map(c => ({ x: c.x * sw, y: c.y * sh }));
    // dest size from quad edge lengths (preserve aspect like the board)
    const w1 = Math.hypot(src[1].x - src[0].x, src[1].y - src[0].y);
    const w2 = Math.hypot(src[2].x - src[3].x, src[2].y - src[3].y);
    const h1 = Math.hypot(src[3].x - src[0].x, src[3].y - src[0].y);
    const h2 = Math.hypot(src[2].x - src[1].x, src[2].y - src[1].y);
    let DW = Math.round(Math.max(w1, w2)), DH = Math.round(Math.max(h1, h2));
    const cap = highRes ? 2000 : 1200;
    const s = Math.min(1, cap / Math.max(DW, DH));
    DW = Math.max(200, Math.round(DW * s)); DH = Math.max(200, Math.round(DH * s));
    const dst = [{ x: 0, y: 0 }, { x: DW, y: 0 }, { x: DW, y: DH }, { x: 0, y: DH }];
    const Hinv = invert3(homography(src, dst));
    const out = document.createElement('canvas'); out.width = DW; out.height = DH;
    const octx = out.getContext('2d');
    const oimg = octx.createImageData(DW, DH);
    const smp = (x, y, ch) => {
      x = Math.max(0, Math.min(sw - 1.001, x)); y = Math.max(0, Math.min(sh - 1.001, y));
      const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0;
      const i = (y0 * sw + x0) * 4;
      const a = srcData[i + ch], bb = srcData[i + 4 + ch], c = srcData[i + sw * 4 + ch], d = srcData[i + sw * 4 + 4 + ch];
      return a * (1 - fx) * (1 - fy) + bb * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy;
    };
    for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) {
      const w = Hinv[2][0] * x + Hinv[2][1] * y + Hinv[2][2];
      const sx = (Hinv[0][0] * x + Hinv[0][1] * y + Hinv[0][2]) / w;
      const sy = (Hinv[1][0] * x + Hinv[1][1] * y + Hinv[1][2]) / w;
      const o = (y * DW + x) * 4;
      oimg.data[o] = smp(sx, sy, 0); oimg.data[o + 1] = smp(sx, sy, 1); oimg.data[o + 2] = smp(sx, sy, 2); oimg.data[o + 3] = 255;
    }
    octx.putImageData(oimg, 0, 0);
    return out;
  }

  function enhance(canvasEl, mode, strength /*0..100*/) {
    const c = canvasEl, x = c.getContext('2d');
    const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
    const t = strength / 100;
    for (let i = 0; i < p.length; i += 4) {
      let r = p[i], g = p[i + 1], b = p[i + 2];
      if (mode === 'gray' || mode === 'document') { const v = .299 * r + .587 * g + .114 * b; r = g = b = v; }
      if (mode === 'board') {
        // whiteboard: push whites, boost color contrast
        const boost = 1 + .55 * t, lift = 18 * t;
        r = Math.min(255, (r - 12 * t) * boost + lift);
        g = Math.min(255, (g - 12 * t) * boost + lift);
        b = Math.min(255, (b - 8 * t) * boost + lift);
        const avg = (r + g + b) / 3, k = 1 + .25 * t;
        r = avg + (r - avg) * k; g = avg + (g - avg) * k; b = avg + (b - avg) * k;
      } else if (mode === 'document') {
        const k = 1 + .9 * t; r = (r - 128) * k + 128 + 12 * t; g = (g - 128) * k + 128 + 12 * t; b = (b - 128) * k + 128 + 12 * t;
      } else if (mode === 'blackboard') {
        const k = 1 + .7 * t; r = r * k + 8 * t; g = g * k + 8 * t; b = b * k + 8 * t;
      } else if (mode === 'gray') {
        const v = p[i]; const k = 1 + .4 * t; const nv = (v - 128) * k + 128; r = g = b = nv;
      }
      p[i] = Math.max(0, Math.min(255, r)); p[i + 1] = Math.max(0, Math.min(255, g)); p[i + 2] = Math.max(0, Math.min(255, b));
    }
    x.putImageData(d, 0, 0);
  }

  function renderResult() {
    const highRes = document.getElementById('highResCheck').checked;
    const mode = document.getElementById('filterSelect').value;
    const strength = +document.getElementById('enhanceRange').value;
    const warped = warp(highRes);
    if (mode !== 'original') enhance(warped, mode, strength);
    const rc = document.getElementById('resultCanvas');
    rc.width = warped.width; rc.height = warped.height;
    rc.getContext('2d').drawImage(warped, 0, 0);
  }

  function init() {
    bind(); showStep(1);
    const input = document.getElementById('scanInput');
    document.getElementById('pickBtn').onclick = () => input.click();
    document.getElementById('dropzone').onclick = (e) => { if (e.target.tagName !== 'INPUT') input.click(); };
    input.onchange = () => { if (input.files[0]) loadFile(input.files[0]); };
    document.getElementById('autoCornersBtn').onclick = () => { corners = [{ x: .08, y: .07 }, { x: .92, y: .07 }, { x: .92, y: .93 }, { x: .08, y: .93 }]; drawHandles(); };
    document.getElementById('resetCornersBtn').onclick = () => { corners = [{ x: .06, y: .06 }, { x: .94, y: .06 }, { x: .94, y: .94 }, { x: .06, y: .94 }]; drawHandles(); };
    document.getElementById('toEnhanceBtn').onclick = () => { showStep(3); renderResult(); };
    document.getElementById('backToCornersBtn').onclick = () => showStep(2);
    document.getElementById('filterSelect').onchange = renderResult;
    document.getElementById('enhanceRange').oninput = renderResult;
    document.getElementById('insertScanBtn').onclick = async () => {
      const rc = document.getElementById('resultCanvas');
      const url = rc.toDataURL('image/jpeg', .92); // high quality to keep circuits sharp
      const caption = document.getElementById('scanCaption').value.trim();
      if (onDone) await onDone(url, caption);
      closeModal('scannerModal'); showStep(1); input.value = '';
    };
  }
  function closeModal(id) { document.getElementById(id).hidden = true; }
  return { init, loadFile, showStep, setOnDone: (fn) => onDone = fn };
})();
window.Scanner = Scanner;
