// 電波がなくても開けるように、アプリのファイルを端末に保存しておく
const CACHE = "osa-da-v30";
const FILES = ["./", "index.html", "en/", "en/index.html", "techo/", "techo/index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "qr/video.svg", "qr/booklet.svg", "qr/site.svg", "qr/app.svg", "img/airway.webp", "img/airway_en.webp", "img/c_art.webp", "img/c_hill.webp", "img/cpap.webp", "img/diet.webp", "img/drug.webp", "img/hgns.webp", "img/howto.webp", "img/oa.webp", "img/position.webp", "img/self.webp", "img/surgery.webp", "img/talk.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// ブラウザの一時保存を使わず、毎回ネットに最新版を確認し、つながらないときは保存しておいた版を出す
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
