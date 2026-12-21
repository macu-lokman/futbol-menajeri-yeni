// Çevrimdışı oynamak için: önce internetten en yeni sürümü dener, yoksa önbellekteki sürümü açar.
const CACHE = 'futbol-menajeri-2-v1';
const FILES = ['./', './index.html', './stil.css', './ek.css', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './veri/ligler.js', './veri/ek.js', './veri/yuzler.js', './veri/armalar.js',
  './motor/temel.js', './motor/lig.js', './motor/mac.js', './motor/kulup.js', './motor/transfer.js', './motor/hafta.js', './motor/elmas.js', './motor/sezon.js',
  './ekran/cizim.js', './ekran/ortak.js', './ekran/cekirdek.js', './ekran/ses.js', './ekran/ana.js', './ekran/takim.js', './ekran/maclar.js', './ekran/transfer.js', './ekran/kulup.js', './ekran/mac.js', './ekran/sezon.js', './ekran/yardim.js', './ekran/profil.js', './ekran/basla.js'];
// sesler ilk çalındıklarında önbelleğe girer
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('futbol-menajeri-2-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
