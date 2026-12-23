/* Offline cache. Bump CACHE when any cached file changes. */
var CACHE = 'guess-the-word-v42';
var FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/style.css',
  './js/version.js', './js/vocab.js', './js/pictos.js', './js/speech.js', './js/levels.js',
  './js/flags.js', './js/verbs.js', './js/game.js', './js/verbgame.js',
  './js/tenses.js', './js/tensegame.js', './js/grammar.js', './js/grammargame.js', './js/articles.js', './js/articlegame.js', './js/topics.js', './js/pathgame.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  // network first so updates show up right away when online; fall back to the cache when offline
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
