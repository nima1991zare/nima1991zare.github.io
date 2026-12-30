/* Offline Persian STT: Whisper via transformers.js (cached, offline after first download)
   + online fallback via Web Speech API fa-IR */
const Voice = (() => {
  let mediaRec = null, chunks = [], audioBlob = null, audioURL = '', recSecs = 0, recTimer = null;
  let pipe = null, loading = false, lastText = '';
  let onInsert = null;

  function fmt(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }

  async function startRec() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    chunks = []; audioBlob = null;
    mediaRec = new MediaRecorder(stream, { mimeType: MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '' });
    mediaRec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    mediaRec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      audioBlob = new Blob(chunks, { type: mediaRec.mimeType || 'audio/webm' });
      audioURL = URL.createObjectURL(audioBlob);
      const pl = document.getElementById('recPlay');
      pl.src = audioURL; pl.hidden = false;
      document.getElementById('transcribeBtn').disabled = false;
    };
    mediaRec.start(250);
    recSecs = 0;
    const btn = document.getElementById('recBtn');
    btn.textContent = '■ توقف ضبط'; btn.classList.add('live');
    recTimer = setInterval(() => { recSecs++; document.getElementById('recTime').textContent = fmt(recSecs); }, 1000);
  }
  function stopRec() {
    clearInterval(recTimer);
    mediaRec?.stop();
    const btn = document.getElementById('recBtn');
    btn.textContent = '● شروع ضبط'; btn.classList.remove('live');
  }

  async function loadModel(progressCb) {
    if (pipe) return pipe;
    if (loading) return null;
    loading = true;
    const model = document.getElementById('modelSelect').value;
    const st = document.getElementById('modelStatus');
    st.textContent = 'در حال دانلود…';
    try {
      const { pipeline, env } = await import('@xenova/transformers');
      env.allowLocalModels = false;
      pipe = await pipeline('automatic-speech-recognition', model, {
        progress_callback: (p) => {
          if (p.status === 'progress' && p.progress != null) progressCb?.(p.progress);
        }
      });
      st.textContent = '✓ آماده آفلاین'; st.className = 'badge online';
      progressCb?.(1);
    } catch (e) {
      console.error(e); st.textContent = 'خطا — اینترنت لازم است';
      pipe = null;
    }
    loading = false;
    return pipe;
  }

  async function blobToFloat16k(blob) {
    const ab = await blob.arrayBuffer();
    const AC = window.AudioContext || window.webkitAudioContext;
    const ac = new AC({ sampleRate: 16000 });
    const buf = await ac.decodeAudioData(ab.slice(0));
    let data = buf.getChannelData(0);
    if (buf.sampleRate !== 16000) {
      const ratio = buf.sampleRate / 16000;
      const len = Math.floor(data.length / ratio);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) out[i] = data[Math.floor(i * ratio)];
      data = out;
    }
    ac.close?.();
    return data;
  }

  async function transcribeOffline() {
    if (!audioBlob) return alert('اول صدا ضبط کن');
    const btn = document.getElementById('transcribeBtn');
    btn.disabled = true; btn.textContent = '⏳ در حال تبدیل (آفلاین)…';
    try {
      const p = await loadModel((v) => {
        const w = document.getElementById('modelProgWrap'); w.hidden = false;
        document.getElementById('modelProg').style.width = Math.round(v * 100) + '%';
      });
      if (!p) throw new Error('model failed');
      const audio = await blobToFloat16k(audioBlob);
      const out = await p(audio, { language: 'persian', task: 'transcribe' });
      lastText = (out.text || '').trim();
      document.getElementById('transcriptOut').textContent = lastText || '(متنی تشخیص داده نشد — نزدیک‌تر ضبط کن)';
      document.getElementById('insertVoiceBtn').disabled = !lastText;
    } catch (e) {
      console.error(e);
      alert('تبدیل آفلاین نشد. یا مدل دانلود نشده (یک‌بار اینترنت لازم است) یا مرورگر حافظه کم دارد. دکمه آنلاین را امتحان کن.');
    }
    btn.disabled = false; btn.textContent = '✨ تبدیل به متن فارسی';
  }

  function onlineFallback() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert('مرورگر تو تشخیص آنلاین ندارد (کروم را امتحان کن).');
    const r = new SR(); r.lang = 'fa-IR'; r.interimResults = false;
    r.onresult = (e) => {
      lastText = e.results[0][0].transcript;
      document.getElementById('transcriptOut').textContent = lastText;
      document.getElementById('insertVoiceBtn').disabled = false;
    };
    r.onerror = (e) => alert('خطای آنلاین: ' + e.error + ' (اینترنت لازم است)');
    alert('الان با صدای بلند صحبت کن… (سرویس آنلاین مرورگر، فارسی)');
    r.start();
  }

  function init() {
    document.getElementById('recBtn').onclick = () => {
      if (mediaRec && mediaRec.state === 'recording') stopRec(); else startRec().catch(() => alert('دسترسی به میکروفون داده نشد.'));
    };
    document.getElementById('loadModelBtn').onclick = () => loadModel((v) => {
      const w = document.getElementById('modelProgWrap'); w.hidden = false;
      document.getElementById('modelProg').style.width = Math.round(v * 100) + '%';
    }).then(() => alert(pipe ? 'مدل آماده است — از این به بعد آفلاین کار می‌کند ✓' : 'دانلود نشد'));
    document.getElementById('transcribeBtn').onclick = transcribeOffline;
    document.getElementById('onlineFallbackBtn').onclick = onlineFallback;
    document.getElementById('insertVoiceBtn').onclick = async () => {
      const text = document.getElementById('transcriptOut').innerText.trim();
      if (!text) return;
      let mediaId = null;
      if (audioBlob) { mediaId = DB.uid(); await DB.putMedia(mediaId, audioBlob); }
      if (onInsert) await onInsert({ text, mediaId });
      document.getElementById('voiceModal').hidden = true;
    };
  }
  return { init, setOnInsert: (fn) => onInsert = fn };
})();
window.Voice = Voice;
