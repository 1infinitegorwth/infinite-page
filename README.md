# Infinite Growth Agency — web

Web corporativa estática de infinitegrowthagency.com (ES/EN).

**Stack:** Next.js 15 (export estático) · TypeScript · Tailwind CSS 4 · Motion · Cloudflare Pages.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera /out
```

## Estructura

- `src/content/site.ts`: todos los textos ES/EN, rutas, oficinas y red de partners. Editar aquí el copy.
- `src/content/terms.*.json`: términos y condiciones.
- `src/views/`: una vista por página, compartida por ambos idiomas.
- `src/app/(es)` y `src/app/(en)/en`: rutas (mismas URLs que la web WordPress anterior).
- `public/_redirects` y `public/_headers`: redirecciones 301 de las URLs antiguas de WordPress y cabeceras (Cloudflare Pages).

## Formulario de contacto

Envío por email con Web3Forms (sin backend). Crear la clave en web3forms.com con el email de destino
La clave pública está en `src/components/ContactForm.tsx` y se puede sobrescribir con `NEXT_PUBLIC_WEB3FORMS_KEY`.

## Despliegue (Cloudflare)

El proyecto está creado como Worker con assets estáticos: `wrangler.jsonc` publica la carpeta `out`.
Deploy command: `npx wrangler deploy`. Plan de migración en `docs/MIGRACION.md`.

Alternativa con Pages:

Workers & Pages → Create → Pages → Connect to Git → `infinite-page`.
- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Output directory: `out`
- Variable de entorno: `NODE_VERSION=22`

Dominio: Custom domains → `infinitegrowthagency.com` y `www`. No tocar los registros MX ni `mail` hasta migrar el correo.
