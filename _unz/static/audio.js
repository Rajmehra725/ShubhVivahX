/* ShubhVivah 3.0 – audio engine: extract, trim, fade, loop, export (all local, no APIs) */
(function (G) {
'use strict';
const SVA = {};
let ac = null;
function ctx() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); return ac; }

/* decode any audio the browser understands; MP4/MOV audio usually decodes here */
async function decode(file) {
  const c = ctx();
  const ab = await file.arrayBuffer();
  try {
    const buffer = await c.decodeAudioData(ab.slice(0));
    return {buffer, mode: 'decode'};
  } catch (e) {
    return {buffer: null, mode: 'fail', error: (e && e.message) || 'decode error'};
  }
}

/* fallback: play the file through Web Audio and record its audio track in real time */
async function capture(file, onProgress) {
  const c = ctx();
  const url = URL.createObjectURL(file);
  const el = document.createElement('video');
  el.src = url; el.crossOrigin = 'anonymous'; el.muted = false; el.volume = 1;
  await new Promise((res, rej) => {
    el.onloadedmetadata = res; el.onerror = () => rej(new Error('cannot read this file'));
    setTimeout(res, 4000);
  });
  const src = c.createMediaElementSource(el);
  const dst = c.createMediaStreamDestination();
  src.connect(dst);
  const mt = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  if (!mt) throw new Error('no recorder');
  const chunks = [];
  const mr = new MediaRecorder(dst.stream, {mimeType: mt, audioBitsPerSecond: 128000});
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(res => { mr.onstop = res; });
  mr.start(500);
  await el.play();
  const dur = isFinite(el.duration) ? el.duration : 0;
  await new Promise(res => {
    const tick = setInterval(() => { if (onProgress && dur) onProgress(Math.min(1, el.currentTime / dur)); }, 250);
    el.onended = () => { clearInterval(tick); res(); };
    setTimeout(() => { clearInterval(tick); res(); }, Math.min(900000, (dur + 2) * 1000));
  });
  mr.stop(); await done; el.pause(); URL.revokeObjectURL(url);
  const blob = new Blob(chunks, {type: mt.split(';')[0]});
  const buffer = await c.decodeAudioData(await blob.arrayBuffer());
  return {buffer, mode: 'capture'};
}

/* render a trimmed / faded / looped / levelled copy */
async function render(buffer, o) {
  const sr = buffer.sampleRate;
  const start = Math.max(0, Math.min(buffer.duration - .05, o.start || 0));
  const end = Math.max(start + .05, Math.min(buffer.duration, o.end || buffer.duration));
  const len = end - start;
  /* loop: repeat the selection until it fills loopLen (or the selection itself) */
  const target = o.loop ? Math.max(len, Math.min(600, o.loopLen || o.target || len)) : len;
  const loops = Math.max(1, Math.min(40, Math.ceil(target / len)));
  const total = len * loops;
  const off = new OfflineAudioContext(buffer.numberOfChannels, Math.ceil(total * sr), sr);
  const src = off.createBufferSource(); src.buffer = buffer;
  const gain = off.createGain();
  const vol = o.volume == null ? 1 : o.volume;
  const fi = Math.min(o.fadeIn || 0, total / 2), fo = Math.min(o.fadeOut || 0, total / 2);
  gain.gain.setValueAtTime(fi > 0 ? 0 : vol, 0);
  if (fi > 0) gain.gain.linearRampToValueAtTime(vol, fi);
  if (fo > 0) { gain.gain.setValueAtTime(vol, Math.max(fi, total - fo)); gain.gain.linearRampToValueAtTime(0, total); }
  src.connect(gain); gain.connect(off.destination);
  src.start(0, start, len * loops);
  return off.startRendering();
}

/* 16-bit PCM WAV */
function wav(buffer) {
  const ch = buffer.numberOfChannels, len = buffer.length, sr = buffer.sampleRate;
  const data = new DataView(new ArrayBuffer(44 + len * ch * 2));
  const str = (o, s) => { for (let i = 0; i < s.length; i++) data.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); data.setUint32(4, 36 + len * ch * 2, true); str(8, 'WAVE');
  str(12, 'fmt '); data.setUint32(16, 16, true); data.setUint16(20, 1, true);
  data.setUint16(22, ch, true); data.setUint32(24, sr, true);
  data.setUint32(28, sr * ch * 2, true); data.setUint16(32, ch * 2, true); data.setUint16(34, 16, true);
  str(36, 'data'); data.setUint32(40, len * ch * 2, true);
  let o = 44;
  const chans = []; for (let c = 0; c < ch; c++) chans.push(buffer.getChannelData(c));
  for (let i = 0; i < len; i++) for (let c = 0; c < ch; c++) {
    const s = Math.max(-1, Math.min(1, chans[c][i]));
    data.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7FFF, true); o += 2;
  }
  return new Blob([data], {type: 'audio/wav'});
}

/* real-time encode of a rendered buffer to webm/opus (mp3 needs FFmpeg, which is not bundled) */
async function toWebm(buffer, onProgress) {
  const c = ctx();
  const dst = c.createMediaStreamDestination();
  const src = c.createBufferSource(); src.buffer = buffer; src.connect(dst);
  const mt = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  if (!mt) return null;
  const chunks = [];
  const mr = new MediaRecorder(dst.stream, {mimeType: mt, audioBitsPerSecond: 160000});
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(res => { mr.onstop = res; });
  mr.start(500); src.start();
  await new Promise(res => {
    const t0 = c.currentTime;
    const tick = setInterval(() => {
      if (onProgress) onProgress(Math.min(1, (c.currentTime - t0) / buffer.duration));
      if (c.currentTime - t0 >= buffer.duration) { clearInterval(tick); res(); }
    }, 200);
  });
  mr.stop(); await done;
  return new Blob(chunks, {type: mt.split(';')[0]});
}

/* waveform peaks */
function peaks(buffer, n) {
  const ch = buffer.getChannelData(0), step = Math.max(1, Math.floor(ch.length / n)), out = [];
  for (let i = 0; i < n; i++) {
    let max = 0;
    for (let j = 0; j < step; j += 8) { const v = Math.abs(ch[i * step + j] || 0); if (v > max) max = v; }
    out.push(max);
  }
  return out;
}

SVA.ctx = ctx; SVA.decode = decode; SVA.capture = capture; SVA.render = render;
SVA.wav = wav; SVA.toWebm = toWebm; SVA.peaks = peaks;
G.SVA = SVA;
})(window);
