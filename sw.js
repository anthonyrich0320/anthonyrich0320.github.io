// Serves the saved copy first, so the game opens with no signal. A new version is fetched in the background and used the next time the game is opened.
const V = 'gridiron-274faa01f291', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gridiron-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; const page = e.request.mode === 'navigate'; e.respondWith(caches.match(page ? './' : e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
