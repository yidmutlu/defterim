/*
  Defterim offline French voice — made by yid.
  Runs a neural voice entirely on the phone: no internet once downloaded.
  - Piper text-to-speech (MIT) via piper-wasm phonemizer (MIT, uses espeak-ng data) and onnxruntime-web (MIT)
  - Voice: "siwis" French female, medium quality (dataset CC BY 4.0, University of Edinburgh)
  The result is an ordinary WAV sound, so it plays like music: also when the iPhone is on silent.
*/
window.FrVoice = (() => {
  const BASE = new URL('./', document.currentScript ? document.currentScript.src : location.href).href;
  const MODEL = 'fr_FR-siwis-medium.onnx';
  // every file the voice needs (for the one-time download)
  const FILES = ['engine.js', 'ort.wasm.min.js', 'ort-wasm-simd.wasm', 'ort-wasm.wasm', 'piper_phonemize.js', 'piper_phonemize.wasm', 'piper_phonemize.data', MODEL + '.json', MODEL];
  const CACHE = 'defterim-voice-v1';

  let initP = null, session = null, cfg = null, phon = null;
  const memo = new Map(); // text -> wav Blob (recent ones)

  const loadScript = src => new Promise((res, rej) => {
    if ([...document.scripts].some(s => s.src === src)) return res();
    const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('load ' + src)); document.head.appendChild(s);
  });

  async function isDownloaded() {
    try { const c = await caches.open(CACHE); for (const f of FILES) if (!(await c.match(BASE + f))) return false; return true; } catch (e) { return false; }
  }

  // one-time download into the phone's storage, with progress (0..1)
  async function download(onProgress) {
    const c = await caches.open(CACHE);
    const sizes = { 'ort-wasm-simd.wasm': 10.6e6, 'ort-wasm.wasm': 9.8e6, 'piper_phonemize.data': 18.1e6, [MODEL]: 63.2e6 };
    const total = FILES.reduce((a, f) => a + (sizes[f] || 2e5), 0);
    let done = 0;
    for (const f of FILES) {
      const url = BASE + f;
      if (await c.match(url)) { done += sizes[f] || 2e5; onProgress && onProgress(done / total); continue; }
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) throw new Error('download ' + f + ' ' + r.status);
      const reader = r.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done: d, value } = await reader.read(); if (d) break; parts.push(value); got += value.length; onProgress && onProgress(Math.min(1, (done + got) / total)); }
      const type = f.endsWith('.wasm') ? 'application/wasm' : f.endsWith('.js') ? 'text/javascript' : f.endsWith('.json') ? 'application/json' : 'application/octet-stream';
      await c.put(url, new Response(new Blob(parts, { type }), { headers: { 'Content-Type': type } }));
      done += sizes[f] || got;
    }
    onProgress && onProgress(1);
  }

  async function remove() { initP = null; session = null; phon = null; memo.clear(); return caches.delete(CACHE); }

  async function fetchCached(f) {
    const c = await caches.open(CACHE); const hit = await c.match(BASE + f);
    return hit || fetch(BASE + f);
  }

  function init() {
    if (initP) return initP;
    initP = (async () => {
      await loadScript(BASE + 'ort.wasm.min.js');
      await loadScript(BASE + 'piper_phonemize.js');
      ort.env.wasm.numThreads = 1; // no special server headers needed
      ort.env.wasm.wasmPaths = BASE;
      cfg = await (await fetchCached(MODEL + '.json')).json();
      const model = await (await fetchCached(MODEL)).arrayBuffer();
      session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      await getPhon();
    })();
    initP.catch(() => { initP = null; });
    return initP;
  }

  // text -> phoneme ids (espeak-ng via WebAssembly). The module is loaded once and reused: fast.
  // It leaks a little memory on every text and dies after about 150, so a fresh one is made every 80.
  let onLine = null, used = 0;
  function getPhon() {
    if (!phon) {
      phon = createPiperPhonemize({ print: l => onLine && onLine(l), printErr: () => {}, locateFile: f => BASE + f });
      phon.catch(() => { phon = null; });
    }
    return phon;
  }
  async function phonemize(text) {
    if (++used > 80) { phon = null; used = 0; }
    const m = await getPhon();
    let ids = null;
    onLine = line => { try { ids = JSON.parse(line).phoneme_ids; } catch (e) {} };
    try { m.callMain(['-l', cfg.espeak.voice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']); }
    catch (e) { phon = null; throw e; }
    finally { onLine = null; }
    if (!ids) { phon = null; throw new Error('phonemize'); }
    return ids;
  }

  function wav(samples, rate) {
    const n = samples.length, v = new DataView(new ArrayBuffer(44 + n * 2));
    const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    // light fade in/out against clicks
    const fade = Math.min(200, n >> 2);
    for (let i = 0; i < n; i++) {
      let s = samples[i]; if (i < fade) s *= i / fade; else if (i > n - fade) s *= (n - i) / fade;
      v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true);
    }
    return new Blob([v.buffer], { type: 'audio/wav' });
  }

  // text -> WAV Blob; speed: 1 = normal, smaller = slower
  async function synth(text, speed = 1) {
    text = String(text || '').trim(); if (!text) return null;
    const key = speed.toFixed(2) + '|' + text;
    if (memo.has(key)) { const b = memo.get(key); memo.delete(key); memo.set(key, b); return b; }
    await init();
    const ids = await phonemize(text);
    const inf = cfg.inference;
    const feeds = {
      input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
      input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
      scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale, inf.length_scale / speed, inf.noise_w]), [3]),
    };
    if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
    const out = await session.run(feeds);
    const blob = wav(out.output.data, cfg.audio.sample_rate);
    memo.set(key, blob); if (memo.size > 60) memo.delete(memo.keys().next().value);
    return blob;
  }

  return { synth, init, download, isDownloaded, remove, CACHE, FILES, BASE };
})();
