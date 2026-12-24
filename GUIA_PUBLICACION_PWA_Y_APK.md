# Guía de Publicación · EuSynergy HealthTech PWA (GitHub Pages y APK)

Esta carpeta (`pwa-dist/`) contiene la **PWA real desacoplada** de **EuSynergy HealthTech** (`2026.12.23-pwa5`):
- **Cero banner** de «Un usuario de Google Apps Script creó esta aplicación».
- **Cero barra de navegador** al abrirla instalada en Android o iOS (`display: standalone`).
- **Ícono oficial limpio** de EuSynergy HealthTech sin el sello pequeño de Microsoft Edge/Chrome.
- **Cámara nativa directa** en el módulo EMS (ya no requiere pestaña emergente al abrir desde la PWA).
- **100 % sincronizada con Apps Script:** todos los módulos clínicos y financieros se cargan al vuelo desde `/exec` vía Fetch-RPC seguro.

## Paso 1 · Publicar en GitHub Pages (2 minutos)

Sube **todo el contenido de la carpeta `pwa-dist/`** a la raíz de la rama `main` de tu repositorio **`eusynergyhealthtech-llc/Eusynergy-HealthTech`**:
- `index.html`
- `manifest.json`
- `sw.js`
- `offline.html`
- `.nojekyll`
- `icons/` (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`)
- `ems/index.html` (respaldo del Hub EMS para accesos legados desde `script.google.com`)
- `assets/` (`Eusynergy_Mapa_Anatomico_Femenino.jpg` y `Eusynergy_Mapa_Anatomico_Masculino.jpg`)

En 1–2 minutos quedará activa en:
`https://eusynergyhealthtech-llc.github.io/Eusynergy-HealthTech/`

## Paso 2 · Instalar con ícono limpio en Android (sin marca de Edge)

1. Abre `https://eusynergyhealthtech-llc.github.io/Eusynergy-HealthTech/` en **Google Chrome** en tu teléfono Android *(recomendado sobre Edge para compilar un WebAPK nativo sin insignia del navegador)*.
2. Toca el botón **«📲 Instalar App en este dispositivo»** en la pantalla de login (o menú `⋮ → Instalar aplicación`).
3. Android instalará **EuSynergy** como aplicación real en tu cajón de apps con el imagotipo oficial puro.

En **iPhone / iPad (Safari):** abre la URL → toca **Compartir** → **«Añadir a pantalla de inicio»**.

## Paso 3 · Empaquetar como `.apk` nativa (cuando desees distribuirla o subirla a Play Store)

1. Entra a [https://www.pwabuilder.com](https://www.pwabuilder.com).
2. Pega `https://eusynergyhealthtech-llc.github.io/Eusynergy-HealthTech/` y pulsa **Start**.
3. Verifica que Manifest + Service Worker + Icons estén en verde y elige **Package for stores → Android → Generate Package** (Trusted Web Activity `.apk` / `.aab`).

## Mantenimiento futuro

Cada vez que cambies `apps-script/Index.html` o `hub-externo/index.html`, regenera `pwa-dist/` ejecutando:
```powershell
node scripts\construir_pwa.js
```
*(Los cambios en módulos internos como `mod_evaluacion.html`, `mod_caja.html`, `mod_reporte.html` o archivos `.gs` aparecen automáticamente en la PWA apenas despliegues con `desplegar_clasp.ps1`, sin tener que volver a subir `pwa-dist/`.)*
