# Migración fuera de IONOS: decisiones y plan

Estado a 15/12/2026. Documento de referencia para cuando se tenga acceso a IONOS.

## Decisiones tomadas

| Pieza | Hoy | Destino | Estado |
|---|---|---|---|
| Web | WordPress (tema Leroux) en servidor IONOS de otra cuenta, IP 93.93.112.18 | Este repo, desplegado en **Cloudflare** (Workers/Pages) | En curso |
| Dominio (registro) | IONOS | **Cloudflare Registrar** | Pendiente de acceso a IONOS |
| DNS | IONOS | **Cloudflare** | Pendiente |
| Correo | Servidor propio en IONOS: MX `mail.infinitegrowthagency.com` → 93.93.112.18 (mismo servidor que la web) | **Zoho Mail** | Pendiente: inventariar buzones |
| Formulario web | Contact Form 7 | **Web3Forms** → finance@infinitegrowthagency.com | Hecho |
| Email visible en la web | — | info@infinitegrowthagency.com | Hecho |

Descartado: Vercel (cuenta bloqueada en el alta). Cloudflare Email Routing no sirve como correo principal: solo reenvía, no tiene buzones ni permite enviar.

## Riesgo principal

El correo vive en el mismo servidor IONOS que la web. **Si se cancela IONOS o ese servidor antes de migrar el correo, info@, finance@ y el resto dejan de funcionar y se pierden los emails guardados.**

## Plan, en este orden

1. **Web nueva publicada** en la URL provisional de Cloudflare y revisada.
2. **Acceso a IONOS** (pendiente).
3. **Inventario de buzones**: info@, finance@, ny@, arg@, bcn@… ¿cuáles son buzones reales y cuáles redirecciones?
4. **Correo a Zoho**: crear buzones, migrar el contenido de los antiguos (herramienta de migración IMAP de Zoho) y cambiar MX, SPF, DKIM y DMARC. El DMARC actual tiene política quarantine/reject: configurar SPF y DKIM de Zoho **antes** de cambiar MX.
5. **Transferir el dominio a Cloudflare**: en IONOS desbloquear el dominio, desactivar la privacidad si bloquea y pedir el código de autorización (auth code). Iniciar la transferencia en Cloudflare (5–7 días). Antes, replicar en Cloudflare todos los registros DNS actuales.
6. **Apuntar la web**: en Cloudflare, Custom domains → `infinitegrowthagency.com` y `www`.
7. **Comprobaciones**: formulario, redirecciones 301, envío y recepción de correo; alta del sitemap en Search Console.
8. **Cancelar IONOS y el WordPress** cuando todo lo anterior funcione.
