// Defterim — made by yid.
// The app opens from the copy stored on the phone, so it works with no internet.
// When online, the page itself (index.html) is fetched fresh first, so updates show up right away.
const CACHE = 'defterim-v10';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), ms))]);

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('version.json')) return; // always straight from the internet

  // The page: try the internet briefly (fresh version), otherwise the stored copy.
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(async c => {
      try {
        const r = await timeout(fetch(req, { cache: 'no-store' }), 2500);
        if (r.ok) { c.put('index.html', r.clone()); return r; }
      } catch (_) {}
      return (await c.match('index.html')) || (await c.match('./')) || new Response('Offline', { status: 503 });
    }));
    return;
  }

  // Icons etc.: stored copy first, refresh in the background.
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || new Response('Offline', { status: 503 });
  }));
});
