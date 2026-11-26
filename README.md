# Gaman Oak · web

Web estática (HTML, CSS y JavaScript, sin framework). Se puede subir tal cual a cualquier hosting.

## Antes de publicar en tu dominio
1. Pon tu dominio en `aq-data-asuncion.js` (`site.origin`) y en `tools/build-blog.js` (constante `SITE`). Ahora pone `https://www.TU-DOMINIO.com`.
2. Genera el blog, el sitemap y el robots.txt: `node tools/build-blog.js` (Node 18 o superior).
3. Sube todos los archivos a la raíz del hosting.
4. Haz que `/admin` y `/dashboard` sirvan `admin.dc.html` (o enlaza directamente a `admin.dc.html`).
5. Google Analytics: pon tu ID (G-...) en `aq-config.js`.

## Base de datos y servidor (pendiente)
Se han quitado Supabase y Vercel. Sin base de datos:
- El panel `/admin` funciona en **modo demostración** (datos de prueba en el navegador).
- Los formularios guardan la solicitud en el navegador del visitante; para recibirlas hay que crear en el nuevo servidor:
  - `POST /api/lead` — recibe el formulario (JSON: name, email, phone, country, kind, message, propertyId, propertyTitle, consentAt, consentText, fillMs, website).
    Descartar si `website` viene relleno o si `fillMs` < 2000 (antibots).
  - `POST /api/track` — visitas anónimas (opcional).
  - `POST /api/notify` — aviso al asesor al asignar un lead (opcional).
- Para conectar el panel a la nueva base de datos hay que adaptar `aq-admin-api.js`.

## Seguridad recomendada en el nuevo hosting
HTTPS obligatorio (HSTS), cabeceras `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`,
`Referrer-Policy: strict-origin-when-cross-origin`, caché larga para `/assets` y `/vendor`, y copia de seguridad diaria de la base de datos.
