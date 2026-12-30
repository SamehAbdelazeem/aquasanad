// Change this number, and v in version.json and index.html, for a new version
const V = 'fish-unit-monitor-30';
const FILES = ['./', 'index.html', 'local.js', 'cloud.js', 'firebase-config.js', 'firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js', 'xlsx.full.min.js', 'qrcode.js', 'jsQR.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'img/aquarium.jpg','img/barra.jpg','img/bass.jpg','img/blue.jpg','img/bream.jpg','img/cage.jpg','img/carp.jpg','img/catfish.jpg','img/concrete.jpg','img/dead.jpg','img/feed.jpg','img/fiber.jpg','img/grass.jpg','img/grouper.jpg','img/hapa.jpg','img/hero.jpg','img/meagre.jpg','img/meds.jpg','img/mullet.jpg','img/nile.jpg','img/pond.jpg','img/ras.jpg','img/redt.jpg','img/scale.jpg','img/shrimp.jpg','img/check.jpg','img/silver.jpg','img/thinlip.jpg','img/trout.jpg','img/water.jpg','img/wgrouper.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('fish-unit-monitor-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.pathname.endsWith('/version.json')) return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    // the setup file may change without a new version, so ask the web first
    if (u.pathname.endsWith('/firebase-config.js')) { try { const n = await fetch(r, { cache: 'no-store' }); if (n.ok) { (await caches.open(V)).put(r, n.clone()); return n; } } catch {} }
    const c = await caches.open(V), hit = await c.match(r, { ignoreSearch: !font }) || (r.mode === 'navigate' ? await c.match('index.html') : undefined);
    if (hit) return hit;
    const n = await fetch(r);
    if (font && (n.ok || n.type === 'opaque')) c.put(r, n.clone());
    return n;
  })());
});
