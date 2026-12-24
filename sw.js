/* EuSynergy HealthTech · Service Worker (2026.12.23-pwa6)
 * Regla de privacidad clínica estricta:
 *   - NUNCA intercepta ni cachea solicitudes POST ni tráfico RPC hacia Google Apps Script.
 *   - Solo almacena el cascarón estático (index.html, manifest, íconos, offline.html y mapas anatómicos).
 */
const CACHE_NAME = 'eusynergy-pwa-2026.12.23-pwa6';
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './offline.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (!req || req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  // Nunca tocar tráfico de Google Apps Script ni de APIs externas
  if (url.hostname.indexOf('google.com') >= 0 || url.hostname.indexOf('googleusercontent.com') >= 0) return;

  // Navegaciones HTML: Network-First para recibir mejoras al instante; respaldo offline si no hay red
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && url.origin === self.location.origin) {
          var copia = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copia); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (cached) {
          return cached || caches.match('./offline.html');
        });
      })
    );
    return;
  }

  // Solo cachear activos estáticos propios del mismo origen (íconos, mapas anatómicos, manifest)
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req).then(function (cached) {
      var red = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copia = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copia); }).catch(function () {});
        }
        return res;
      }).catch(function () { return cached; });
      return cached || red;
    })
  );
});
