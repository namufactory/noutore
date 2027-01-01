// 自動で作ったファイルです（app/build-site.js）。直接書きかえないでください
"use strict";
const VERSION = "eca6b12e6bee";
const CACHE = "noutore-" + VERSION;
const FILES = [
  "./",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "renzoku-keisan.html",
  "tsumiki-soko.html",
  "hanabi-junban.html",
  "futatsu-suiso.html",
  "omise-tana.html",
  "tenbin.html",
  "tile-hari.html",
  "hachimitsu.html",
  "koneko-michi.html",
  "okurimono.html",
  "coaster.html",
  "ahiru.html",
  "yaoya.html",
  "manpuku.html",
  "atehame.html",
  "konpeito.html",
  "hotaru.html",
  "kinko.html",
  "tourou.html",
  "shasou.html",
  "funsui.html",
  "atodashi.html",
  "sori.html",
  "mannaka.html",
  "kaigara.html"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("noutore-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 先にしまっておいたファイルを使う（電波がなくても動く）。ないものだけネットから取る
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(c =>
      c.match(req, { ignoreSearch: true }).then(hit => {
        if (hit) return hit;
        if (req.mode === "navigate") return fetch(req).catch(() => c.match("./"));
        return fetch(req);
      })
    ).catch(() => fetch(req))
  );
});
