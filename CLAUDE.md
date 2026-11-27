# UR studio, sitio

Sitio de UR studio, estudio de diseño y desarrollo web en Santiago, Chile.

Las instrucciones privadas del proyecto (fuentes de diseño, método de trabajo, revisión de marca, voz) están en `CLAUDE.local.md`, fuera del repo. Si existe, leerlo antes de trabajar.

## Técnico

- Astro 5 + Tailwind 4 (vía `@tailwindcss/vite`), desplegado en Vercel. Sin CMS: el contenido vive en el código.
- **pnpm, nunca npm.** `pnpm dev` (localhost:4321), `pnpm build`, `pnpm preview`. Los builds permitidos están en `pnpm-workspace.yaml`.
- Componentes propios sobre el sistema de marca. Nada de librerías de componentes genéricas.
- Estructura: `src/pages`, `src/layouts`, `src/components`, `src/data` (contenido), `src/styles/global.css` (tokens en `@theme`).
- Calidad de código: TypeScript estricto (`astro/tsconfigs/strictest`), ESLint (Astro + jsx-a11y estricto), Prettier (plugins Astro y Tailwind), `.editorconfig`. **`pnpm check`** corre `astro check`, ESLint y Prettier; se corre al cerrar cada sección y debe quedar en cero. `pnpm format` formatea. Sin ganchos de pre-commit.
- TypeScript 6 fijo: `astro check` aún no soporta TypeScript 7.
- Fuentes servidas desde el sitio, sin Google Fonts: Parkinsans y Space Mono vía Fontsource; Shantell es una instancia propia en `public/fonts/shantell-sans-nota.woff2` (INFM 25, BNCE 0, wght 340, latín), generada con `fonttools varLib.instancer` desde `@fontsource-variable/shantell-sans` (`latin-full-italic`). Clase `font-nota` + `italic`.
- Tu color: variable `--acc` / `--acc-sombra` (utilidades `bg-acc`, etc.), azul por defecto; la cambia el estuche.
- Formulario: Web3Forms (sin servidor; la clave de acceso es pública por diseño). Antispam con honeypot, sin captcha. Debe funcionar sin JavaScript.
- Contenido pendiente va entre corchetes, por ejemplo "[captura de CutLog]".

## Tokens

Los colores y las fuentes salen del sistema de marca. No se inventan valores nuevos.

- Papel `#FAFAF8` (fondo), Tinta `#1C1A18` (texto; nunca `#000`, `#111` ni `#FFF`), Grafito `#3A3A3A` (notas).
- Lima `#C6F432` / `#9DC41A` solo en el logo. Estuche, un color por servicio: sitios nuevos azul `#6FD0F5`, rediseños amarillo `#FFE53B`, autoadministrables naranjo `#FF9A3C`, a medida rosado `#FF7EB6`.
- Parkinsans para todo el texto. Shantell Sans itálica contenida solo para la palabra de la firma y las notas al margen. Space Mono Italic solo para "studio" del logo.
- El logo se exporta del archivo de marca; no se redibuja.

## Reglas de marca que tocan el código

- Lima nunca como texto sobre fondo claro.
- Sin sombras ni degradados.
- Destacador solo en el logo, la firma "you are ___" y el estuche.
- El cursor "_" nunca se separa de "UR" en el logo.
- Tu color siempre como relleno con texto en tinta, nunca como texto.
- Evitar: etiquetas en mayúsculas, metadatos con puntos medios, numeración 01/02 sin secuencia real, grillas de cards iguales, destacar palabras fuera de la firma, animaciones de entrada en cada sección.

## Calidad

- Mobile primero; se valida en el navegador a 390, 768 y 1440. Nada se desborda: los textos largos bajan de línea.
- Accesible: contraste AA mínimo, teclado, foco visible, `prefers-reduced-motion`.
- Ninguna información importante depende de una animación; la página se lee completa sin JavaScript.
- Carga rápida.
