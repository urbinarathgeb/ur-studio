// Genera public/og.png, la imagen para compartir (1200 × 630), con la firma del hero.
// Uso: node scripts/og.mjs
// Toma los colores y el ">" de src/styles/global.css, el logo de src/components/LogoUr.astro y
// Parkinsans de node_modules, así la imagen no inventa valores. Necesita playwright-core con
// Chromium, como los videos (scripts/video/README.md): el del proyecto o la ruta de PLAYWRIGHT_CORE.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, site } from './video/shared.mjs';

const css = readFileSync(join(site, 'src/styles/global.css'), 'utf8');
const token = (name) => {
  const value = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1];
  if (!value) throw new Error(`Falta el color ${name} en global.css`);
  return value;
};
const chev = css.match(/--ur-chev:\s*(polygon\([^;]+\));/)?.[1];
// Los puntos con que se arma el ">" (--chev-out-top y los demás): van en la misma regla.
const chevPoints = (css.match(/--chev-[a-z-]+:\s*[^;]+;/g) ?? []).join(' ');
const chevRatio = Number(css.match(/--ur-chev-ratio:\s*([\d.]+);/)?.[1]);
if (!chev || !chevRatio) throw new Error('Falta el ">" (--ur-chev) en global.css');

const logo = readFileSync(join(site, 'src/components/LogoUr.astro'), 'utf8');
const mark = logo.match(/<svg viewBox="0 0 404 192"[^>]*>([\s\S]*?)<\/svg>/)?.[1];
if (!mark) throw new Error('No encontré el logo en LogoUr.astro');

// La fuente va incrustada: una página en blanco no puede cargar archivos locales.
const font = readFileSync(
  join(
    site,
    'node_modules/@fontsource-variable/parkinsans/files/parkinsans-latin-wght-normal.woff2',
  ),
).toString('base64');

// La palabra por defecto del hero y su frase (src/data/home.ts, heroWords).
const word = 'visible';
const phrase = 'Que te vean y te entiendan.';
const what = 'Sitios web para pymes y emprendedores de todo Chile.';

// Todo va centrado y dentro del cuadrado central (x 285 a 915): WhatsApp y otras apps
// recortan la miniatura al centro, en cuadrado.
const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><style>
@font-face { font-family: Parkinsans; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 300 800; }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body {
  position: relative;
  background: ${token('paper')};
  color: ${token('ink')};
  font-family: Parkinsans, sans-serif;
  -webkit-font-smoothing: antialiased;
}
/* El ">" del logo, enorme y recortado, tono sobre tono: sus extremos salen de la imagen. */
.chev {
  position: absolute;
  height: 1180px;
  aspect-ratio: ${chevRatio};
  left: 742px;
  top: -320px;
  background: ${token('surface')};
  ${chevPoints}
  clip-path: ${chev};
}
.box {
  position: absolute;
  inset: 0 285px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.sig {
  display: flex;
  align-items: flex-end;
  gap: 0.2em;
  font-size: 116px;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1;
}
.sig svg { height: 0.86em; width: auto; display: block; fill: currentColor; }
.sel {
  font-size: 0.6em;
  line-height: 1.05;
  padding: 0 0.12em;
  background: ${token('select-strong')};
}
.phrase { margin-top: 28px; font-size: 37px; font-weight: 600; letter-spacing: -0.02em; }
.what {
  margin-top: 16px;
  max-width: 520px;
  font-size: 26px;
  line-height: 1.3;
  color: ${token('ink-soft')};
  text-wrap: balance;
}
</style></head><body>
<div class="chev"></div>
<div class="box">
  <div class="sig"><svg viewBox="0 0 404 192">${mark}</svg><span class="sel">${word}</span></div>
  <p class="phrase">${phrase}</p>
  <p class="what">${what}</p>
</div>
</body></html>`;

const browser = await chromium().launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const loaded = await page.evaluate(() => document.fonts.check('600 40px Parkinsans'));
if (!loaded) throw new Error('No cargó Parkinsans');
const out = process.argv[2] ?? join(site, 'public/og.png');
await page.screenshot({ path: out, type: 'png' });
await browser.close();
console.log(`Imagen para compartir: ${out}`);
