# Cortes de video de los proyectos

Arma el video de cada proyecto para la escena Proyectos: tomas cortas del sitio real, zooms rápidos a un detalle, vuelta al plano general y barridos con desenfoque entre tomas. El ">" no va dentro del video: lo pone el encuadre del sitio.

1. `capture.mjs` abre el sitio del proyecto, recorre sus momentos y guarda una captura a doble resolución de cada uno, con la caja del detalle.
2. `camera.html` mueve una cámara sobre esas capturas, cuadro a cuadro.
3. `render.mjs` saca los cuadros y los codifica en `public/proyectos/<id>-<variante>.mp4`, con su póster.

```bash
node scripts/video/capture.mjs dar escritorio
```

```bash
node scripts/video/render.mjs dar escritorio
```

- Cada proyecto se configura en `projects/<id>.mjs`: la URL, y por variante (`escritorio`, `movil`) el tamaño de captura, el tamaño del video y las tomas.
- El video de escritorio tiene la proporción del encuadre ">" de la escena; el detalle cae donde el ">" deja ver (`focus`).
- Necesita `playwright-core` con Chromium y `ffmpeg`. Las capturas y los cuadros quedan en `.cache/video/`.
