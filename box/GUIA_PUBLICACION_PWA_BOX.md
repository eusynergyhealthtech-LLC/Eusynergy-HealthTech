# Guía de Publicación e Instalación — PWA EuSynergy Box

Paquete estático compilado (2026.12.26-box-pwa1) listo para GitHub Pages, Cloudflare Pages o cualquier servidor HTTPS.

## Archivos del paquete
- `index.html` — App principal EuSynergy Box con puente Fetch-RPC y botón «Instalar App»
- `tv.html` — Pantalla TV 16:9 (Sala de Pesas / Box) sin banner de Apps Script
- `tools.html` — EuSynergy Tools (VBT BLE/USB, %1RM, Timers, Tempo) con Web Bluetooth/Serial nativo
- `manifest.json` — Manifiesto instalable (`display: standalone`, shortcuts a TV y Tools)
- `sw.js` — Service Worker (cachea solo cascarón estático con prefijo `eusynergy-box-pwa-`; nunca cachea POST ni GAS)
- `offline.html`, `.nojekyll`, `icons/*` (5 íconos PNG propios de EuSynergy Box)

## Regenerar cuando actualices el código de EuSynergy Box
```powershell
node .\scripts\construir_pwa_box.js
```

## Cómo instalarla como App (una vez publicada en HTTPS)
- **Android (Chrome / Edge):** abre la URL → toca **«📲 Instalar»** (o menú ⋮ → *Instalar aplicación*). Se instala como WebAPK independiente en tu pantalla de inicio.
- **iPhone / iPad (Safari):** abre la URL → toca **Compartir (□↑)** → **Añadir a pantalla de inicio**.
- **PC (Windows / Mac en Chrome o Edge):** abre la URL → clic en el ícono de **Instalar app** en la barra de direcciones (o el botón **«📲 Instalar»** en la barra superior).
- **APK opcional (Google Play / instalación directa):** pega la URL HTTPS en https://www.pwabuilder.com para generar un paquete Android TWA (.apk/.aab) firmado.
