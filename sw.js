const CACHE = 'synapz-nodes-7979ab1cf936';
const PRECACHE = ["./","index.html","manifest.webmanifest","favicon.svg","logo.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","icons/apple-touch-icon.png","assets/ChatGPT_Image_Aug_30__2026__11_27_12_PM_(2)_1788134153064-DYFgXPp4.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_13_PM_(3)_1788134153065-FCKrGcoW.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_13_PM_(6)_1788134153062-C8LTpo5R.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_13_PM_(4)_1788134153065-Bi6xcJtu.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_12_PM_(1)_1788134153064-CBZBd1rJ.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_13_PM_(5)_1788134153062-nDJ61wxk.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_14_PM_(8)_1788134153063-UKN7YrE_.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_14_PM_(10)_1788134153062-Dh6nKDqA.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_13_PM_(7)_1788134153063-CeU1ysgA.webp","assets/ChatGPT_Image_Aug_30__2026__11_27_14_PM_(9)_1788134153064-BHhVKXcW.webp","assets/index-CChVp8yG.css","assets/index-z4n7xi2R.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('synapz-nodes-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }).then((r) => { if (!r.ok) throw new Error('bad'); const copy = r.clone(); caches.open(CACHE).then((c) => c.put('index.html', copy)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; })));
});
