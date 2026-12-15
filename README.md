# Infinite Growth Agency — web

Web corporativa estática de infinitegrowthagency.com (ES/EN).

**Stack:** Next.js 15 (export estático) · TypeScript · Tailwind CSS 4 · Motion · Vercel.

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
- `vercel.json`: redirecciones 301 de las URLs antiguas de WordPress y cabeceras.

## Formulario de contacto

Envío por email con Web3Forms (sin backend). Crear la clave en web3forms.com con el email de destino
y configurarla en Vercel como `NEXT_PUBLIC_WEB3FORMS_KEY` (ver `.env.example`).

## Despliegue

Importar el repo en Vercel (framework: Next.js). Dominio: añadir `infinitegrowthagency.com` y `www` en Vercel
y apuntar en IONOS solo los registros A/CNAME de la web; no tocar los registros MX del correo.
