# Sistema de diseño en el código

Cómo se traduce la marca de UR studio al sitio. Las reglas de código (stack, convenciones, calidad) están en `CLAUDE.md`.

> Estado: el sistema "tech first" (rediseño v2) es la base vigente del sitio y está anotado en Decisiones (10 dic 2026). Mientras la pestaña Marca y el Figma de marca no se reescriban, este archivo es la referencia de marca para construir (ver "Pendiente").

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

Las escenas usan roles (`--bg`, `--tx`, `--mu`, `--line`, `--sig`) que apuntan a esos tokens. Cada escena tiene su luz: Inicio y Proyectos en papel (las grabaciones son claras), Servicios y Contacto en tinta (de noche), Proceso en menta pálido. Sin degradados; la única sombra es la plana de los bloques (excepción anotada en Decisiones).

## Tipografía

Parkinsans (variable) para todo el texto, servida desde el sitio vía Fontsource. Shantell Sans salió con el sistema tech first: ninguna pieza la usa y no se carga.

## Recursos y componentes

- **Logo** (`LogoUr.astro`): "ur" con el ">" entre la u y la r, más "studio". Exportado de Figma (2080:2 / 2081:159), no se redibuja.
- **Imagen para compartir e íconos**: el logo en tinta sobre menta intensa (`select-strong`), sin nada más; la misma pieza sirve de foto de perfil. "ur studio" en la imagen para compartir, la "ur" sola en los íconos. Es el único lugar donde la menta intensa va de fondo: en miniatura se reconoce mejor que la tinta (que se lee como negro) o el papel (que se pierde en un chat claro).
- **Firma "UR \___"**: el logo seguido de la palabra variable sobre el bloque de selección (`select`), siempre con una frase en español pegada. En el hero, la "ur" se abre y muestra que UR es "you are"; el cierre usa la misma firma con un campo.
- **El nombre en el hero** (`HeroStory.astro`): sin presentación aparte; el hero entero se lee desde el primer cuadro. La primera vez en cada navegador (`localStorage`, clave `ur:intro-seen`; `?intro` lo repite), la "ur" de la firma se abre en su lugar: "urbina rathgeb" (la palabra se aparta), se cierra, "you are" con la palabra al lado ("you are visible") y vuelve a "ur visible". Unos cuatro segundos, con el tiempo justo para leer cada paso; no depende del scroll. Si la línea no cabe, la firma entera se achica, y sube un poco si la g o la y bajarían sobre la frase: el resto del hero no se mueve. Tocar la "ur" lo repite. No corre si entras directo a otra escena (#servicios) ni con movimiento reducido.
- **Hero, jerarquía**: la firma con su frase; debajo, en tinta, qué hago y para quién; después, en gris, cómo trabajo y la cotización en 24 horas; al final, el botón de WhatsApp. Las cuatro palabras van en la esquina.
- **La forma ">"**: es la del logo (el espacio entre la u y la r), no un ">" literal: los brazos se afinan hacia la punta y la punta va bajo el centro. Definida una sola vez en `global.css` (sus puntos en `--chev-*`, armados en `--ur-chev`, y la proporción en `--ur-chev-ratio`) y usada en el fondo, el barrido entre escenas y las marcas de Servicios y Proceso. Excepción: el marco de las grabaciones de Proyectos, más ancho para mostrar bien el sitio.
- **El ">" grande** (`Stage.astro`): el ">" del logo enorme y recortado detrás de cada escena, con sus extremos siempre fuera de la pantalla, tono sobre tono y en otra posición en cada una. Da capas sin sombras ni degradados.
- **Escenario** (`Stage.astro` y `src/scripts/stage.ts`): la pantalla queda fija y el scroll cambia de escena; cada cambio entra detrás del ">" del logo entero, en menta, que barre la pantalla (hacia atrás, en espejo): se ven sus brazos que se afinan hacia la punta. Su ancho es 0,3 veces el alto de la pantalla; el del logo (0,404) domina demasiado. Sin JS o con movimiento reducido, página normal.
- **Rueda** (`SceneNav.astro`): indica la escena y sirve de navegación; se gira con el dedo o el mouse. En móvil baja a la zona del pulgar: arrastrarla hacia los lados la gira y deslizar hacia arriba o abajo sobre ella cambia de escena, como en el resto de la pantalla.
- **Escenas**: `ServicesScene` ("¿Qué necesitas hoy?": eliges tu situación, el título pasa a "Hoy, ___" con tu respuesta y aparece la respuesta con precio fijo y WhatsApp; en el celular, las cuatro situaciones quedan debajo de la respuesta, siempre en el mismo orden y con su precio en columna (la abierta, marcada con el ">"), así se cambia con un toque, se comparan los precios y se habla siempre en situaciones; lo que vale para los cuatro (boleta, ajustes, el panel de +$250.000 y los extras) va en una sola nota bajo la lista, fuera de las respuestas; en escritorio ancho, un esquema de bloques de lo que recibes se reacomoda con View Transitions; sin JS se ven todas las respuestas), `ProjectsScene` (índice angosto y la grabación dentro de un ">"; el título va chico encabezando el índice, porque aquí manda el trabajo, y en el celular va solo entre el logo y el video; destacados aquí, todos en `/proyectos`, que cierra con WhatsApp y los precios; solo se muestran los proyectos con grabaciones, `recorded` en `src/data/home.ts`, así nunca queda un marcador a la vista), `ProcessScene` (recorrido que se avanza tocando: un paso abierto a la vez, el ">" marca dónde estás y los hitos de tiempo y pago se ven siempre; flechas del teclado y deslizar en el celular como atajo; sin JS, los cinco pasos abiertos), `ContactScene` (el mensaje de WhatsApp ya viene armado y, si quieres, le sumas tu palabra; el formulario es un segundo estado; en los dos, una línea chica dice desde dónde trabajo y mi correo).
- **Camino a WhatsApp**: "Escríbeme por WhatsApp" del inicio abre WhatsApp directo; el "Escríbeme" de arriba lleva a Contacto, donde están WhatsApp y el formulario. Todos los mensajes parten con "Hola Javier, vengo de tu sitio." (`siteMessage` en `src/data/home.ts`) y suman lo que la persona eligió: su situación en el botón de cada respuesta de Servicios y su palabra en Contacto. El mensaje de Contacto no lleva la situación tocada en Servicios (tocar una opción para ver el precio no es declararla): solo preselecciona el formulario.
- **Preguntas para cotizar** (`/cuentame`): la presentación en tinta con el ">" grande y las preguntas en papel. Las opciones son botones de contorno que se llenan de tinta al marcarlos. Cada pregunta aparece solo si le toca a quien responde; sin JS se ven todas. Se marca lo opcional, no lo obligatorio, y se avisa arriba.
- **Botón** (`pill`): contorno de tinta; `pill-solid` en tinta llena (en Contacto, al revés).
- **Foto de Javier** (`src/assets/javier.jpg`): solo en Contacto, junto al mensaje.
- **Lugar y correo** (`ReachLine.astro`): «Trabajo desde Santiago, para todo Chile.» y el correo, en una línea chica al final de Contacto y de /proyectos. No hay pie de página fijo: abajo está la rueda y el "Escríbeme" de arriba ya lleva a Contacto desde cualquier escena. El correo se muestra solo cuando existe (`reach.email` en `src/data/home.ts`); va sin punto final, para que no se copie con él.

## Estilos

- **Tailwind para lo estático**: maquetación, espaciado, tipografía y color en las clases de cada componente. Tokens en `@theme` de `global.css` (`bg-paper`, `text-ink`, `border-line`…). Los roles que cambian por escena (`fg`, `muted`, `line`, `sig`) leen variables, así funcionan también en Contacto, que es oscura. Móvil hasta 760 px: `max-md:`.
- **Piezas repetidas** como utilidades propias en `global.css`: `pill` y `pill-solid` (botones), `sel` (bloque de selección), `title` (título de escena), `label` (rótulo corto), `tri` (el ">" de los botones).
- **CSS propio para los mecanismos**, dentro de su componente: el escenario y las escenas (`Stage.astro`), la rueda (`SceneNav.astro`), el nombre que se abre (`HeroStory.astro`), el encuadre y los acomodos de Proyectos (`ProjectsScene.astro`), el campo de la palabra y el segundo estado del formulario (`ContactScene.astro`), los estados y esquemas de Servicios (`ServicesScene.astro`), el recorrido de Proceso (`ProcessScene.astro`).
- Capas: Tailwind va en capas (`theme`, `base`, `utilities`) y el CSS de los componentes sin capa, así que **el CSS de un componente siempre gana sobre una utilidad**. No mezclar: un elemento con reglas propias para una propiedad no lleva utilidad para esa misma propiedad (o la utilidad va con `!`).
- Sin reset de Tailwind (preflight): la base propia está en `@layer base`.

## Evitar

Etiquetas en mayúsculas, metadatos con puntos medios, numeración 01/02 sin secuencia real, grillas de cards iguales, destacar palabras fuera de la firma, animaciones de entrada en cada sección.

## Movimiento

- Nunca lleva información: sin movimiento se ve el estado final.
- Respeta `prefers-reduced-motion` (la "ur" no se abre, sin escenario fijo, videos quietos).

## Pendiente

- Llevar al Figma de marca y reescribir con eso la pestaña Marca: paleta verde, logo "tech first", firma "UR ___", forma ">", sombra plana. El destacador, el estuche, los colores por servicio, las notas en grafito y Shantell ya no se usan.
