# Sistema de diseño en el código

Cómo se traduce la marca de UR studio al sitio. Las reglas de código (stack, convenciones, calidad) están en `CLAUDE.md`.

## Principios

- UX primero: uso, legibilidad y accesibilidad antes que gusto.
- La base no es ley: si algo se ve genérico o cae en un cliché, se cambia, aunque ya esté hecho.
- Consistencia antes que variedad: cada recurso tiene un rol claro y se usa siempre igual.
- El color es del visitante (tu color); el grafito es de Javier (revisión y criterio).

## Color

Tokens en `src/styles/global.css` (`@theme`). No se inventan valores nuevos.

| Token                     | Valor                 | Uso                                              |
| ------------------------- | --------------------- | ------------------------------------------------ |
| `paper`                   | `#FAFAF8`             | Fondo. Nunca crema ni `#FFF`                     |
| `ink`                     | `#1C1A18`             | Texto y contornos. Nunca `#000` ni `#111`        |
| `graphite`                | `#3A3A3A`             | Notas al margen y textos secundarios             |
| `lime` / `lime-shade`     | `#C6F432` / `#9DC41A` | Solo el logo                                     |
| `blue` / `blue-shade`     | `#6FD0F5` / `#3BAEDB` | Sitios nuevos                                    |
| `yellow` / `yellow-shade` | `#FFE53B` / `#F2B705` | Rediseños                                        |
| `orange` / `orange-shade` | `#FF9A3C` / `#E8590C` | Autoadministrables                               |
| `pink` / `pink-shade`     | `#FF7EB6` / `#E6307A` | A medida                                         |
| `accent` / `accent-shade` | uno de los cuatro     | Tu color: lo define el estuche, azul por defecto |

- Un servicio, siempre el mismo color.
- Tu color siempre como relleno, con texto en `ink`; nunca como texto. Todo lo que lleva color tiene contorno en `ink`, porque contra el papel el contraste es bajo.
- Lima nunca como texto. Sin sombras ni degradados.

## Tipografía

| Familia                          | Clase              | Uso                                               |
| -------------------------------- | ------------------ | ------------------------------------------------- |
| Parkinsans (variable)            | `font-sans`        | Todo el texto                                     |
| Shantell Sans, itálica contenida | `font-note italic` | Solo la palabra de la firma y las notas al margen |
| Space Mono Italic                | `font-mono`        | Solo "studio" del logo                            |

Shantell se sirve como instancia fija (INFM 25, BNCE 0, wght 340) en `public/fonts/shantell-sans-note.woff2`.

## Recursos y componentes

- **Logo** (`Logo.astro`): exportado del Figma de marca, no se redibuja. Siempre lima. El cursor "\_" nunca se separa de "UR".
- **Firma** (`Signature.astro`): "you are" con la u y la r en contorno de tiralínea (desde ~40 px), la palabra en Shantell sobre el destacador y el cursor "\_". Siempre con una frase en español pegada, sin nada entre la firma y su frase. En escritorio, en dos líneas.
- **Destacador** (`Highlighter.astro`): dos pasadas biseladas que se superponen, con la forma propia de cada color (`src/data/highlighter.ts`). Solo en el logo, la firma, el estuche y el UR de El estudio.
- **Estuche** (`PencilCase.astro`): los cuatro servicios como plumas. Es un recurso, no navegación. Radios nativos (clic, toque, flechas del teclado). Elegir una cambia tu color, la palabra de la firma, los textos del hero y el mensaje de WhatsApp, y se guarda en `sessionStorage`. Escritorio: columna junto al texto; tablet: bajo el texto; móvil: apiladas, todas a la vista. La elegida sale hacia la izquierda.
- **Botón** (`Button.astro`): `primary` (tinta), `secondary` (contorno) y `accent` (tu color). Las acciones principales van en `accent`.
- **Foto de Javier** (`src/assets/javier.jpg`): solo en el cierre, en círculo con contorno junto al mensaje de WhatsApp: es a quien le escribes. No va como retrato decorativo en otras secciones.
- **Notas al margen**: grafito y Shantell, cada una con su inclinación. Representan revisión y criterio.
- **Proceso** (`Process.astro`): bloques compactos, número grande alternando de lado. El número se llena con tu color al llegar; en los pasos 2 y 5, la revisión en grafito tacha la promesa genérica y firma la propia. Desde 1100 px los bloques se encajan en zigzag; antes, sin encaje. Si varios pasos entran juntos a la pantalla, se completan de a uno y en orden.
- **El estudio** (`Studio.astro`): el UR en contorno sobre las dos pasadas del destacador en tu color, con el desfase del logo; conecta con la firma (UR es "you are"). No es el logo: sin cursor, sin "studio", sin brillo. Sin foto.
- **Cierre** (`Closing.astro`): la firma con un campo en lugar de la palabra; arma el mensaje de WhatsApp. La foto de Javier va junto al mensaje, como en un chat. El cursor parpadea mientras el cierre está en pantalla (único movimiento continuo; quieto con movimiento reducido).
- **Preguntas y formulario** (`Faq.astro`, `ContactForm.astro`): lado a lado desde 1100 px; primero las dudas, después escribir con calma.

## Evitar

Etiquetas en mayúsculas, metadatos con puntos medios, numeración 01/02 sin secuencia real, grillas de cards iguales, destacar palabras fuera de la firma, animaciones de entrada en cada sección.

## Movimiento

- Rápido y una sola vez. Nunca lleva información: sin movimiento se ve el estado final.
- Respeta `prefers-reduced-motion`.
