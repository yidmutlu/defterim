// Defterim — made by yid.
// The app opens from the copy stored on the phone, so it works with no internet.
// When online, the page itself (index.html) is fetched fresh first, so updates show up right away.
const CACHE = 'defterim-v41';
const FILES = ['./', 'index.html', 'lessons.js?v=41', 'learn.js?v=41', 'spell.js?v=41', 'trip/trip.css?v=41', 'trip/course.js?v=41', 'trip/words.js?v=41', 'trip/art.js?v=41', 'trip/font/nunito-latin.woff2', 'fonts/intertight-latin.woff2', 'fonts/intertight-latin-ext.woff2', 'trip/sounds.js?v=41', 'trip/rules.js?v=41', 'trip/more.js?v=41', 'trip/trip.js?v=41', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const VOICE = 'defterim-voice'; // the downloaded French voice lives in its own store and is kept across updates

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE && /^defterim-v\d/.test(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), ms))]);

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('version.json')) return; // always straight from the internet

  // Voice files: from the phone's voice store when downloaded, otherwise the internet.
  if (url.pathname.includes('/voice/')) {
    e.respondWith((async () => {
      // the small engine script: newest from the internet when possible (updates), stored copy offline
      if (url.pathname.endsWith('engine.js')) {
        try { const r = await timeout(fetch(req, { cache: 'no-store' }), 2500); if (r.ok) { for (const k of await caches.keys()) if (k.startsWith(VOICE)) (await caches.open(k)).put(req, r.clone()); return r; } } catch (_) {}
      }
      for (const k of await caches.keys()) {
        if (!k.startsWith(VOICE)) continue;
        const hit = await (await caches.open(k)).match(req, { ignoreSearch: true });
        if (hit) return hit;
      }
      try { return await fetch(req); } catch (_) { return new Response('Offline', { status: 503 }); }
    })());
    return;
  }

  if (url.pathname.endsWith('/words-fr.txt')) return; // spell.js keeps its own copy, across updates
  if (url.pathname.includes('/audio/')) return; // trip voices: trip.js keeps its own copies

  // The page: try the internet briefly (fresh version), otherwise the stored copy.
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(async c => {
      try {
        const r = await timeout(fetch(req, { cache: 'no-store' }), 2500);
        if (r.ok) { const copy = r.clone(); e.waitUntil(copy.clone().text().then(t => t.includes('const VERSION = ' + CACHE.slice(10) + ';') && c.put('index.html', copy))); return r; } // a newer page is stored together with its own files (install), never mixed with these
      } catch (_) {}
      return (await c.match('index.html')) || (await c.match('./')) || new Response('Offline', { status: 503 });
    }));
    return;
  }

  // Icons etc.: stored copy first, refresh in the background.
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: !/\.(js|css)$/.test(url.pathname) }); // scripts: only the exact version
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response('Offline', { status: 503 });
  }));
});
