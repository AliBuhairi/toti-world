/* TALIA WORLD service worker: offline copy + automatic updates.
 * Network first (so a new release wins immediately), cache as the offline fallback.
 * BUILD and FILES are rewritten by `node tools/release.js` – do not edit by hand. */
var BUILD = '6173d9910b';
var FILES = ["./","index.html",".gitignore","audio/README.md","audio/manifest.js","css/style.css","js/app.js","js/art/icons.js","js/art/mascot.js","js/art/people.js","js/content/animals.js","js/content/arabic.js","js/content/colors.js","js/content/english.js","js/content/games.js","js/content/garden.js","js/content/registry.js","js/content/stories.js","js/content/words.js","js/core/i18n.js","js/core/nav.js","js/core/progress.js","js/core/router.js","js/core/store.js","js/core/strings.js","js/core/update.js","js/core/util.js","js/core/voice.js","js/screens/cards.js","js/screens/games.js","js/screens/home.js","js/screens/menus.js","js/screens/parent.js","js/screens/pin.js","js/screens/rest.js","js/screens/stories.js","js/ui/components.js","version.json"];
var CACHE = 'talia-' + BUILD;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('talia-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copy); }); }
    return res;
  }).catch(function () { return caches.match(r, { ignoreSearch: true }); }));
});
