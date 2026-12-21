// Genera las imágenes de marca de public/: la imagen para compartir (og.png, 1200 × 630, el logo
// "ur studio" sobre menta) y los íconos (favicon.svg, favicon-32.png y apple-touch-icon.png, la
// "ur" sola sobre menta, porque "studio" no cabe en un cuadrado).
// Uso: node scripts/brand-images.mjs
// Toma los colores de src/styles/global.css, el logo de src/components/LogoUr.astro y Parkinsans
// de node_modules, así las imágenes no inventan valores. Necesita playwright-core con Chromium,
// como los videos (scripts/video/README.md): el del proyecto o la ruta de PLAYWRIGHT_CORE.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, site } from './video/shared.mjs';

const css = readFileSync(join(site, 'src/styles/global.css'), 'utf8');
const token = (name) => {
  const value = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1];
  if (!value) throw new Error(`Falta el color ${name} en global.css`);
  return value;
};
const bg = token('select-strong');
const fg = token('ink');

const logo = readFileSync(join(site, 'src/components/LogoUr.astro'), 'utf8');
const mark = logo
  .match(/<svg viewBox="0 0 404 192"[^>]*>([\s\S]*?)<\/svg>/)?.[1]
  ?.replaceAll('fill="currentColor"', `fill="${fg}"`)
  .replace(/\s+/g, ' ')
  .replace(/ >/g, '>')
  .trim();
if (!mark) throw new Error('No encontré el logo en LogoUr.astro');

// La fuente va incrustada: una página en blanco no puede cargar archivos locales.
const font = readFileSync(
  join(
    site,
    'node_modules/@fontsource-variable/parkinsans/files/parkinsans-latin-wght-normal.woff2',
  ),
).toString('base64');

// El ícono: la "ur" centrada en un cuadrado de menta, ocupando el 80 % del ancho.
// Con esquinas redondeadas para la pestaña; sin ellas para el iPhone, que las redondea solo.
const icon = (rounded) => {
  const w = 512 * 0.8;
  const h = (w * 192) / 404;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512"${rounded ? ' rx="64"' : ''} fill="${bg}"/>
<svg x="${((512 - w) / 2).toFixed(1)}" y="${((512 - h) / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 404 192">${mark}</svg>
</svg>
`;
};

// La imagen para compartir: el logo completo, con las proporciones de LogoUr.astro ("studio" a
// 1,6 veces la altura de la "ur", separado 0,2 y alineado a la base). Ocupa 520 px de ancho para
// quedar entero dentro del cuadrado central (x 285 a 915): WhatsApp recorta la miniatura al centro.
const ogWidth = 520;
const og = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><style>
@font-face { font-family: Parkinsans; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 300 800; }
* { margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { display: grid; place-items: center; background: ${bg}; color: ${fg}; font-family: Parkinsans, sans-serif; }
.logo { display: inline-flex; align-items: baseline; gap: 0.2em; line-height: 1; font-size: 100px; }
.logo svg { height: 1em; width: auto; display: block; }
.logo span { font-weight: 400; font-size: 1.6em; letter-spacing: -0.02em; line-height: 1; }
</style></head><body>
<div class="logo"><svg viewBox="0 0 404 192">${mark}</svg><span>studio</span></div>
</body></html>`;

const pub = join(site, 'public');
writeFileSync(join(pub, 'favicon.svg'), icon(true));

const browser = await chromium().launch();
const shot = async (html, size, path, transparent = false) => {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  return { page, done: () => page.screenshot({ path, omitBackground: transparent }) };
};

// og.png: ajusta el tamaño del logo hasta que mida ogWidth de ancho.
{
  const { page, done } = await shot(og, { width: 1200, height: 630 }, join(pub, 'og.png'));
  const loaded = await page.evaluate(() => document.fonts.check('400 40px Parkinsans'));
  if (!loaded) throw new Error('No cargó Parkinsans');
  await page.evaluate((target) => {
    const el = document.querySelector('.logo');
    el.style.fontSize = `${(100 * target) / el.getBoundingClientRect().width}px`;
  }, ogWidth);
  await done();
}

// Los PNG del ícono: el favicon de respaldo y el del iPhone.
const iconPage = (svg, px) =>
  `<!doctype html><html><head><style>* { margin: 0; } html, body { background: transparent; } svg { display: block; width: ${px}px; height: ${px}px; }</style></head><body>${svg}</body></html>`;
for (const [name, px, rounded] of [
  ['favicon-32.png', 32, true],
  ['apple-touch-icon.png', 180, false],
]) {
  const { done } = await shot(
    iconPage(icon(rounded), px),
    { width: px, height: px },
    join(pub, name),
    rounded,
  );
  await done();
}

await browser.close();
console.log(
  'Imágenes de marca en public/: og.png, favicon.svg, favicon-32.png, apple-touch-icon.png',
);
