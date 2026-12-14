# Sistema de diseño en el código

Cómo se traduce la marca de UR studio al sitio. Las reglas de código (stack, convenciones, calidad) están en `CLAUDE.md`.

> Estado: el sistema "tech first" (rediseño v2) es la base vigente del sitio. Parte de lo que sigue es provisorio y falta llevarlo al Figma de marca y a Decisiones (ver "Pendiente").

## Principios

- UX primero: uso, legibilidad y accesibilidad antes que gusto.
- La base no es ley: si algo se ve genérico o cae en un cliché, se cambia, aunque ya esté hecho.
- Consistencia antes que variedad: cada recurso tiene un rol claro y se usa siempre igual.

## Color

Paleta verde noche y menta (Figma ur-studio_web, sistema 2080:2). Tokens en `src/styles/global.css` (`:root`). No se inventan valores nuevos.

| Token            | Valor     | Uso                                               |
| ---------------- | --------- | ------------------------------------------------- |
| `paper`          | `#FAFAF8` | Fondo. Nunca `#FFF`                               |
| `ink`            | `#162020` | Texto, contornos y escenas oscuras. Nunca `#000`  |
| `ink-soft`       | `#4D5E5C` | Textos secundarios                                |
| `surface`        | `#E6F2EB` | Superficies (fondo de capturas)                   |
| `surface-strong` | `#C2DFCF` | Superficie marcada                                |
| `select`         | `#C2DFCF` | Bloque de selección detrás de la palabra variable |
| `select-strong`  | `#7FCBA4` | Selección intensa, foco de la marca               |
| `border`         | `#BAC6C3` | Líneas y bordes                                   |
| `link`           | `#2F6E54` | Enlaces                                           |

Las escenas usan roles (`--bg`, `--tx`, `--mu`, `--line`, `--sig`) que apuntan a esos tokens. Cada escena tiene su luz: Inicio y Proyectos en papel (las grabaciones son claras), Servicios y Contacto en tinta (de noche), Proceso en menta pálido. Sin degradados; la única sombra es la plana de los bloques (excepción por anotar en Decisiones).

## Tipografía

| Familia               | Uso                                     |
| --------------------- | --------------------------------------- |
| Parkinsans (variable) | Todo el texto                           |
| Shantell Sans (nota)  | Solo el campo de la palabra en Contacto |

Shantell se sirve como instancia fija en `public/fonts/shantell-sans-note.woff2`.

## Recursos y componentes

- **Logo** (`LogoUr.astro`): "ur" con el ">" entre la u y la r, más "studio". Exportado de Figma (2080:2 / 2081:159), no se redibuja.
- **Firma "UR \___"**: el logo seguido de la palabra variable sobre el bloque de selección (`select`), siempre con una frase en español pegada. En el hero, la presentación muestra que UR es "you are"; el cierre usa la misma firma con un campo.
- **Presentación del hero** (`HeroStory.astro`): guion por scroll, una vez por visita (`sessionStorage`, clave `ur:intro-seen`; `?intro` la repite). "UR studio" → la u y la r viajan a "urbina rathgeb" → a "you are" → vuelven a la firma. Al llegar, la palabra pasa una vez por las cuatro y se queda; recién ahí entran la bajada, las palabras y el botón. La navegación se oculta durante la presentación. "Saltar" la da por vista.
- **La forma ">"**: es la del logo (el espacio entre la u y la r), no un ">" literal: los brazos se afinan hacia la punta y la punta va bajo el centro. Definida una sola vez en `global.css` (`--ur-chev`, `--ur-chev-ratio`) y usada en el fondo, el barrido entre escenas (su punta y ángulo) y las marcas de Servicios y Proceso. Excepción: el marco de las grabaciones de Proyectos, más ancho para mostrar bien el sitio.
- **El ">" grande** (`Stage.astro`): el ">" del logo enorme y recortado detrás de cada escena, con sus extremos siempre fuera de la pantalla, tono sobre tono y en otra posición en cada una. Da capas sin sombras ni degradados.
- **Escenario** (`Stage.astro` y `src/scripts/stage.ts`): la pantalla queda fija y el scroll cambia de escena; cada cambio entra detrás de un ">" que barre. Sin JS o con movimiento reducido, página normal.
- **Rueda** (`SceneNav.astro`): indica la escena y sirve de navegación; se gira con el dedo o el mouse. En móvil baja.
- **Escenas**: `ServicesScene` ("¿Qué necesitas hoy?": eliges tu situación, el título pasa a "Hoy, ___" con tu respuesta y aparece la respuesta con precio fijo y WhatsApp; en escritorio ancho, un esquema de bloques de lo que recibes se reacomoda con View Transitions; sin JS se ven todas las respuestas), `ProjectsScene` (índice angosto y la grabación dentro de un ">"; destacados aquí, todos en `/proyectos`), `ProcessScene` (recorrido que se avanza tocando: un paso abierto a la vez, el ">" marca dónde estás y los hitos de tiempo y pago se ven siempre; flechas del teclado y deslizar en el celular como atajo; sin JS, los cinco pasos abiertos), `ContactScene` (escribes tu palabra y se arma el mensaje de WhatsApp; el formulario es un segundo estado).
- **Botón** (`pill`): contorno de tinta; `pill-solid` en tinta llena (en Contacto, al revés).
- **Foto de Javier** (`src/assets/javier.jpg`): solo en Contacto, junto al mensaje.

## Estilos

- **Tailwind para lo estático**: maquetación, espaciado, tipografía y color en las clases de cada componente. Tokens en `@theme` de `global.css` (`bg-paper`, `text-ink`, `border-line`…). Los roles que cambian por escena (`fg`, `muted`, `line`, `sig`) leen variables, así funcionan también en Contacto, que es oscura. Móvil hasta 760 px: `max-md:`.
- **Piezas repetidas** como utilidades propias en `global.css`: `pill` y `pill-solid` (botones), `sel` (bloque de selección), `title` (título de escena), `label` (rótulo corto), `tri` (el ">" de los botones).
- **CSS propio para los mecanismos**, dentro de su componente: el escenario y las escenas (`Stage.astro`), la rueda (`SceneNav.astro`), la intro (`HeroStory.astro`), el encuadre y los acomodos de Proyectos (`ProjectsScene.astro`), el campo de la palabra y el segundo estado del formulario (`ContactScene.astro`), los estados y esquemas de Servicios (`ServicesScene.astro`), el recorrido de Proceso (`ProcessScene.astro`).
- Capas: Tailwind va en capas (`theme`, `base`, `utilities`) y el CSS de los componentes sin capa, así que **el CSS de un componente siempre gana sobre una utilidad**. No mezclar: un elemento con reglas propias para una propiedad no lleva utilidad para esa misma propiedad (o la utilidad va con `!`).
- Sin reset de Tailwind (preflight): la base propia está en `@layer base`.

## Evitar

Etiquetas en mayúsculas, metadatos con puntos medios, numeración 01/02 sin secuencia real, grillas de cards iguales, destacar palabras fuera de la firma, animaciones de entrada en cada sección.

## Movimiento

- Nunca lleva información: sin movimiento se ve el estado final.
- Respeta `prefers-reduced-motion` (sin presentación, sin escenario fijo, videos quietos).

## Pendiente

- Llevar a Figma de marca y a Decisiones: paleta verde, logo "tech first", firma "UR ___" en el hero, sombra plana. El destacador, el estuche y los colores por servicio ya no se usan.
