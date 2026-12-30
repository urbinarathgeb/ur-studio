# UR studio, sitio

Sitio de UR studio, estudio de diseño y desarrollo web en Santiago, Chile.

- El sistema de diseño en el código (tokens, tipografía, componentes, reglas de marca) está en `DESIGN.md`: @DESIGN.md
- Las instrucciones privadas del proyecto (fuentes de diseño, método de trabajo, revisión de marca, voz) están en `CLAUDE.local.md`, fuera del repo. Si existe, leerlo antes de trabajar.

## Idioma

- **El código va en inglés:** nombres de archivos y componentes, variables, funciones, props, tipos, claves de datos, clases CSS, tokens, atributos `data-*`, ids, eventos y claves de almacenamiento.
- **En español:** los comentarios y todo el contenido visible (textos, `aria-label`, `alt`, `legend`).
- La documentación del repo (`CLAUDE.md`, `DESIGN.md`) va en español.

## Técnico

- Astro 5 + Tailwind 4 (vía `@tailwindcss/vite`), desplegado en Vercel. Sin CMS: el contenido vive en el código.
- Dominio: urstudio.cl, inscrito en NIC Chile con los DNS en Vercel (certificado automático). www.urstudio.cl y ur-studio-kappa.vercel.app redirigen a él desde el panel de Vercel (Domains).
- **pnpm, nunca npm.** `pnpm dev` (localhost:4321), `pnpm dev:red` (accesible desde otros dispositivos de la red, para probar en el teléfono), `pnpm build`, `pnpm preview`. Los builds permitidos están en `pnpm-workspace.yaml`.
- Componentes propios sobre el sistema de marca. Nada de librerías de componentes genéricas.
- Estructura: `src/pages` (home e `/proyectos`), `src/layouts/Base.astro` (meta, SEO, modo prueba), `src/components` (una escena por componente, más `Stage`, `HeroStory`, `SceneNav`, `LogoUr` y `ReachLine`), `src/scripts/stage.ts` (escenario y rueda), `src/data` (contenido) y `src/styles/global.css` (tokens, base y utilidades propias).
- Estilos: Tailwind para lo estático, CSS propio dentro del componente para los mecanismos (ver `DESIGN.md`, Estilos). Tailwind sin su reset (preflight).
- Calidad de código: TypeScript estricto (`astro/tsconfigs/strictest`), ESLint (Astro + jsx-a11y estricto), Prettier (plugins Astro y Tailwind), `.editorconfig`. **`pnpm check`** corre `astro check`, ESLint y Prettier; se corre al cerrar cada sección y debe quedar en cero. `pnpm format` formatea. Sin ganchos de pre-commit.
- TypeScript 6 fijo: `astro check` aún no soporta TypeScript 7.
- Fuentes servidas desde el sitio, sin Google Fonts: Parkinsans vía Fontsource, la única familia.
- Interacción con scripts propios de Astro, sin frameworks. La "ur" del hero se abre una sola vez en cada navegador (se recuerda en `localStorage`); `?intro` en la dirección lo repite.
- Formulario: Web3Forms (sin servidor; la clave de acceso es pública por diseño). Antispam con honeypot, sin captcha. Debe funcionar sin JavaScript.
- `/cuentame`: las preguntas que Javier manda por WhatsApp antes de cotizar (`src/data/intake.ts`). Pública pero sin listar: no se enlaza desde el sitio, no va en el mapa y lleva `noindex` (no se bloquea en `robots.txt`: ahí se anunciaría y Google no vería el `noindex`). Se envía con Web3Forms; si falla, ofrece mandar las respuestas por WhatsApp. El cotizador privado lee el correo por los rótulos (`mail`) y las opciones: si cambia uno, se cambia en los dos lados.
- Variables de entorno públicas en `.env.example` (tipadas en `src/env.d.ts`): `PUBLIC_PREVIEW=true` marca la versión de prueba (el formulario avisa en vez de enviar y el sitio no se indexa); `PUBLIC_WEB3FORMS_KEY`, `PUBLIC_WHATSAPP_NUMBER` y `PUBLIC_SITE_URL` se cargan en Vercel.
- Imagen para compartir e íconos, hechos con `node scripts/brand-images.mjs`, que toma los colores y el logo del código y Parkinsans de `node_modules` (necesita `playwright-core` con Chromium, como los videos). `public/og.png` (1200 × 630) es el logo "ur studio" sobre menta, entero dentro del cuadrado central, porque WhatsApp recorta la miniatura; el título y la descripción ya van debajo, así que la imagen no lleva texto. `favicon.svg`, `favicon-32.png` y `apple-touch-icon.png` son la "ur" sola sobre menta: "studio" no cabe en un cuadrado.
- Medición con Vercel Analytics (`Base.astro`). Los eventos propios son de pago, así que se cuentan como visitas a rutas virtuales: `/clic/whatsapp/<escena>`, `/escena/<escena>` (la que queda un segundo en pantalla, una vez por visita), `/eleccion/<servicio>` (la situación elegida en Servicios) y `/formulario/enviado` o `/formulario/error`. Las escenas avisan con los eventos `ur:situation` y `ur:form`. En local no se envía nada.
- Correo público: hola@urstudio.cl, en `reach.email` (`src/data/home.ts`; vacío, no se muestra). Se recibe con ImprovMX, que reenvía a la casilla de Javier, y se responde desde Gmail ("Enviar correo como") con Resend por SMTP; los dos en plan gratuito. Sus registros están en el DNS de Vercel: los de la raíz (MX y SPF) son de ImprovMX, y `resend._domainkey`, `send`, `rsend` y `_dmarc` son del envío. El sitio no usa Resend: la clave vive solo en Gmail.
- Contenido pendiente va entre corchetes, por ejemplo "[Qué cambió con CutLog, en una frase.]". Un proyecto sin grabaciones no se muestra: se marca `recorded` cuando las tiene.

## Calidad

- Mobile primero; se valida en el navegador a 320, 390, 768 y 1440, y en escritorio bajo (1280×640 y 1470×845: notebooks con las barras del navegador). Nada se desborda ni se corta: los textos largos bajan de línea.
- Accesible: contraste AA mínimo, teclado, foco visible, `prefers-reduced-motion`.
- Ninguna información importante depende de una animación; la página se lee completa sin JavaScript.
- Carga rápida.
