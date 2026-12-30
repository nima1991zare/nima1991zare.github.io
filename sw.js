/* Service worker
   - fonts/icons/uploads (immutable): cache-first
   - CSS/JS: network-first so portfolio updates are visible immediately
   - pages: network-first with offline fallback
   - API and the entire admin panel: NEVER touched by this worker */
var CACHE = "nima-v102";
var PRECACHE = [
  "/",
  "/about",
  "/work",
  "/essays/marl-fl-serverless-iot",
  "/en/essays/marl-fl-serverless-iot",
  "/process",
  "/en/process",
  "/essays",
  "/en/essays",
  "/privacy",
  "/terms",
  "/refund-policy",
  "/cookie-policy",
  "/data-deletion",
  "/licenses",
  "/static/css/fonts.css",
  "/static/css/home.css?v=73",
  "/static/css/start.css?v=7",
  "/static/css/site-nav.css?v=2",
  "/static/css/product.css?v=8",
  "/static/css/particles.css?v=4",
  "/static/css/editorial.css?v=8",
  "/static/css/essays.css?v=3",
  "/static/css/research.css?v=3",
  "/static/css/process.css?v=1",
  "/static/css/legal.css?v=4",
  "/static/js/morph.js?v=24",
  "/static/js/site-nav.js?v=3",
  "/static/js/particles.js?v=3",
  "/static/css/capabilities.css?v=13",
  "/static/css/dark.css?v=16",
  "/static/css/cursor.css?v=2",
  "/static/js/app.js?v=77",
  "/static/css/chat.css?v=4",
  "/static/css/brief-agent.css?v=2",
  "/static/js/chat.js?v=7",
  "/static/js/brief-agent.js?v=3",
  "/static/chat-data.json?v=4",
  "/static/js/i18n.js?v=64",
  "/static/js/consent.js?v=2",
  "/static/js/product.js?v=16",
  "/static/js/theme.js?v=4",
  "/static/js/capabilities.js?v=2",
  "/static/js/editorial.js?v=8",
  "/static/fonts/spacegrotesk_v22_V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2",
  "/static/fonts/dmsans_v17_rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K4.woff2",
  "/static/icons/logo-mark.webp?v=2",
  "/static/icons/favicon-32.png?v=2",
  "/static/icons/apple-touch-icon.png?v=2",
  "/static/icons/logo-192.png",
  "/manifest.json"
];
var IMMUTABLE = ["/static/fonts/", "/static/icons/", "/static/uploads/"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf("nima-") === 0 && k !== CACHE;
      })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isImmutable(pathname) {
  for (var i = 0; i < IMMUTABLE.length; i++) {
    if (pathname.indexOf(IMMUTABLE[i]) === 0) return true;
  }
  return false;
}

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;

  // API and admin panel (page + its css/js): always straight to network
  if (url.pathname.startsWith("/api/") ||
      url.pathname.startsWith("/admin") ||
      url.pathname === "/static/js/admin.js" ||
      url.pathname === "/static/css/admin.css") {
    return;
  }

  // immutable assets: cache-first
  if (isImmutable(url.pathname)) {
    e.respondWith(
      caches.match(e.request).then(function (hit) {
        return hit || fetch(e.request).then(function (res) {
          if (res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  // Versioned application assets: network-first with an offline fallback.
  if (url.pathname.startsWith("/static/") || url.pathname === "/manifest.json") {
    e.respondWith(
      caches.open(CACHE).then(function (c) {
        return fetch(e.request).then(function (res) {
          if (res.ok) c.put(e.request, res.clone());
          return res;
        }).catch(function () { return c.match(e.request); });
      })
    );
    return;
  }

  // pages: network-first, offline fallback to cached shell
  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (hit) {
        return hit || caches.match("/");
      });
    })
  );
});
