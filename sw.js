// mobil-yap.js üretir, elle değiştirme
const ON = 'plan2027-', DEPO = ON + '8df64dd2a541';
const DOSYALAR = ["./","manifest.webmanifest","font/sofia-dar-latin-ext.woff2","font/sofia-dar-latin.woff2","font/sofia-latin-ext.woff2","font/sofia-latin.woff2","icon/ikon-180.png","icon/ikon-192.png","icon/ikon-512.png","icon/ikon-maske-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(DEPO).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith(ON) && k !== DEPO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(DEPO).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(y => y || fetch(e.request)));
});
