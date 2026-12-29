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

  const memo = new Map(); // text -> wav Blob (recent ones)
  const SAID = 'defterim-said', KEEP = 400; // every text is worked out once, then its sound is kept on the phone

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

  async function remove() { rest(); core = null; memo.clear(); await caches.delete(SAID); return caches.delete(CACHE); }

  async function fetchCached(f) {
    const c = await caches.open(CACHE); const hit = await c.match(BASE + f);
    return hit || fetch(BASE + f);
  }

  // The engine itself: words -> sounds of speech (espeak-ng) -> a wave (onnx). Needs ort and createPiperPhonemize in g, and nothing of the page,
  // so it can run in a worker, away from the screen: there it never makes the app stutter.
  function engine(g, files, cfg, model) {
    const { ort, createPiperPhonemize } = g; ort.env.wasm.numThreads = 1; // no special server headers needed
    ort.env.wasm.wasmPaths = { 'ort-wasm-simd.wasm': files['ort-wasm-simd.wasm'], 'ort-wasm.wasm': files['ort-wasm.wasm'] };
    const ready = ort.InferenceSession.create(model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
    let phon = null, onLine = null, used = 0; // the phonemizer leaks a little memory on every text and dies after about 150, so a fresh one is made every 80
    const getPhon = () => { if (!phon) { phon = createPiperPhonemize({ print: l => onLine && onLine(l), printErr: () => {}, locateFile: f => files[f] }); phon.catch(() => { phon = null; }); } return phon; };
    async function phonemize(text) {
      if (++used > 80) { phon = null; used = 0; } const m = await getPhon(); let ids = null; onLine = line => { try { ids = JSON.parse(line).phoneme_ids; } catch (e) {} };
      try { m.callMain(['-l', cfg.espeak.voice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']); } catch (e) { phon = null; throw e; } finally { onLine = null; }
      if (!ids) { phon = null; throw new Error('phonemize'); } return ids;
    }
    function wav(samples, rate) {
      const n = samples.length, v = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
      const fade = Math.min(200, n >> 2); // light fade in/out against clicks
      for (let i = 0; i < n; i++) { let s = samples[i]; if (i < fade) s *= i / fade; else if (i > n - fade) s *= (n - i) / fade; v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true); }
      return v.buffer;
    }
    return { ready: ready.then(getPhon), async say(text, speed) {
      const session = await ready, ids = await phonemize(text), inf = cfg.inference, big = a => BigInt64Array.from(a.map(BigInt));
      const feeds = { input: new ort.Tensor('int64', big(ids), [1, ids.length]), input_lengths: new ort.Tensor('int64', big([ids.length]), [1]), scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale, inf.length_scale / speed, inf.noise_w]), [3]) };
      if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor('int64', big([0]), [1]);
      return wav((await session.run(feeds)).output.data, cfg.audio.sample_rate);
    } };
  }
  const WORK = `const engine = ${engine}; let e; onmessage = async ({ data: d }) => { try {
    if (d.files) { importScripts(d.files['ort.wasm.min.js']); importScripts(d.files['piper_phonemize.js']); e = engine(self, d.files, d.cfg, d.model); await e.ready; postMessage({ id: d.id }); }
    else { const buf = await e.say(d.text, d.speed); postMessage({ id: d.id, buf }, [buf]); } } catch (x) { postMessage({ id: d.id, error: String(x && x.message || x) }); } };`;

  let core = null, urls = [], nap = 0, noWorker = false; // core: a promise of { say }
  function rest() { clearTimeout(nap); if (core) core.then(c => c.end && c.end()).catch(() => {}); core = null; urls.forEach(u => URL.revokeObjectURL(u)); urls = []; } // gives the memory back
  async function start() {
    const files = {}, small = FILES.filter(f => f !== 'engine.js' && !f.startsWith(MODEL));
    for (const f of small) { const u = URL.createObjectURL(await (await fetchCached(f)).blob()); urls.push(u); files[f] = u; }
    const cfg = await (await fetchCached(MODEL + '.json')).json(), model = await (await fetchCached(MODEL)).arrayBuffer();
    if (!noWorker && window.Worker) try {
      const src = URL.createObjectURL(new Blob([WORK], { type: 'text/javascript' })); urls.push(src); const w = new Worker(src), wait = new Map(); let n = 0;
      w.onmessage = ({ data: d }) => { const p = wait.get(d.id); wait.delete(d.id); if (p) d.error ? p[1](new Error(d.error)) : p[0](d.buf); }; w.onerror = e => { for (const p of wait.values()) p[1](new Error(e.message || 'worker')); wait.clear(); };
      const ask = (m, t) => new Promise((ok, no) => { const id = ++n; wait.set(id, [ok, no]); w.postMessage({ id, ...m }, t || []); setTimeout(() => { if (wait.delete(id)) no(new Error('slow')); }, 45000); });
      try { const copy = model.slice(0); await ask({ files, cfg, model: copy }, [copy]); } catch (e) { w.terminate(); throw e; }
      return { say: (text, speed) => ask({ text, speed }), end: () => w.terminate() };
    } catch (e) { noWorker = true; console.warn('voice worker', e); } // an old browser: work in the page, as before
    await loadScript(files['ort.wasm.min.js']); await loadScript(files['piper_phonemize.js']); const e = engine(window, files, cfg, model); await e.ready; return e;
  }
  function init() { if (!core) { core = start(); core.catch(() => { core = null; }); } return core; }

  // text -> WAV Blob; speed: 1 = normal, smaller = slower. When several are asked at once only the newest waits its turn: the others answer null.
  let busy = false, next = null;
  async function make(text, speed, key) {
    clearTimeout(nap); const buf = await (await init()).say(text, speed), blob = new Blob([buf], { type: 'audio/wav' }); nap = setTimeout(rest, 90000); // asleep after a minute and a half without work
    try { const c = await caches.open(SAID); await c.put(place(key), new Response(blob)); if (Math.random() < .05) { const k = await c.keys(); for (const r of k.slice(0, Math.max(0, k.length - KEEP))) await c.delete(r); } } catch (e) {}
    return blob;
  }
  const place = key => BASE + 'said/' + encodeURIComponent(key), remember = (key, blob) => { memo.delete(key); memo.set(key, blob); if (memo.size > 60) memo.delete(memo.keys().next().value); return blob; };
  async function synth(text, speed = 1, early) { // early: get a text ready that will be needed soon, only when there is nothing else to do
    text = String(text || '').trim(); if (!text) return null; const key = speed.toFixed(2) + '|' + text;
    if (memo.has(key)) return remember(key, memo.get(key));
    try { const hit = await (await caches.open(SAID)).match(place(key)); if (hit) return remember(key, await hit.blob()); } catch (e) {}
    if (busy) { if (early) return null; if (next) next(false); if (!await new Promise(ok => { next = ok; })) return null; }
    busy = true; try { return remember(key, await make(text, speed, key)); } finally { busy = false; const go = next; next = null; if (go) go(true); }
  }

  return { synth, init, download, isDownloaded, remove, CACHE, FILES, BASE };
})();
