/* EuSynergy HealthTech · Service Worker (2026.12.28-pwa7)
 * Regla de privacidad clínica estricta:
 *   - NUNCA intercepta ni cachea solicitudes POST, endpoints RPC/API ni tráfico hacia Google Apps Script.
 *   - Solo almacena el cascarón estático (index.html, manifest, íconos, offline.html y mapas anatómicos).
 *   - Precaché tolerante a fallos con Promise.allSettled + coincidencia offline con ignoreSearch: true.
 */
const CACHE_NAME = 'eusynergy-pwa-2026.12.28-pwa7';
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
      .then(function (cache) {
        return Promise.allSettled(
          PRECACHE.map(function (recurso) {
            return cache.add(recurso).catch(function () { return null; });
          })
        );
      })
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

  // Nunca tocar tráfico de Google Apps Script, APIs externas ni endpoints RPC
  if (url.hostname.indexOf('google.com') >= 0 || url.hostname.indexOf('googleusercontent.com') >= 0) return;
  if (/(?:_eusRpc|\/exec\b|\/api\/)/i.test(url.pathname + url.search)) return;

  // Navegaciones HTML: Network-First para recibir mejoras al instante; respaldo offline con ignoreSearch
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && url.origin === self.location.origin) {
          var cc = String(res.headers && res.headers.get('Cache-Control') || '');
          if (!/no-store/i.test(cc)) {
            var copia = res.clone();
            caches.open(CACHE_NAME).then(function (c) { c.put('./index.html', copia); }).catch(function () {});
          }
        }
        return res;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match('./offline.html', { ignoreSearch: true });
        });
      })
    );
    return;
  }

  // Solo cachear activos estáticos propios del mismo origen (íconos, mapas anatómicos, manifest)
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var red = fetch(req).then(function (res) {
        if (res && res.ok) {
          var cc = String(res.headers && res.headers.get('Cache-Control') || '');
          if (!/no-store/i.test(cc)) {
            var copia = res.clone();
            caches.open(CACHE_NAME).then(function (c) { c.put(req, copia); }).catch(function () {});
          }
        }
        return res;
      }).catch(function () { return cached; });
      return cached || red;
    })
  );
});
