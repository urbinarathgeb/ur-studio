// Saca los cuadros de la cámara a 30 fps y los codifica en public/proyectos, con su póster.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium, here, load, site } from './shared.mjs';

const FPS = 30;
const { id, variant, config, work } = await load();
const shots = JSON.parse(readFileSync(join(work, 'shots.json'), 'utf8'));
const frames = join(work, 'frames');
rmSync(frames, { recursive: true, force: true });
mkdirSync(frames);

const camera = {
  viewport: config.viewport,
  video: config.video,
  focus: config.focus,
  fit: config.fit,
  inset: config.inset,
  loop: config.loop,
  shot: config.shot,
  base: pathToFileURL(work).href,
  shots: shots.map((s) => ({ ...s, zoom: s.zoom ?? 2 })),
};
const browser = await chromium().launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: config.video });
await page.addInitScript(`window.CONFIG = ${JSON.stringify(camera)};`);
await page.goto(pathToFileURL(join(here, 'camera.html')).href);
await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
await page.evaluate(() => window.READY);
const total = Math.round((await page.evaluate(() => window.DURATION)) * FPS);
// La caja del detalle cuadro a cuadro, para las marcas del sitio (solo en loops).
const track = [];
for (let f = 0; f < total; f++) {
  await page.evaluate((t) => window.render(t), f / FPS);
  if (config.loop) {
    const r = await page.evaluate((t) => window.focusRect(t), f / FPS);
    track.push(r && [r.x, r.y, r.w, r.h, r.z].map((v) => Math.round(v * 1000) / 1000));
  }
  await page.screenshot({
    path: join(frames, `${String(f).padStart(4, '0')}.jpg`),
    type: 'jpeg',
    quality: 92,
  });
}
await browser.close();

const out = join(site, 'public', 'proyectos', `${id}-${variant}`);
if (config.loop) {
  const { writeFileSync } = await import('node:fs');
  writeFileSync(`${out}.json`, JSON.stringify({ fps: FPS, track }));
}
const ff = (...args) =>
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
ff(
  '-framerate',
  String(FPS),
  '-i',
  join(frames, '%04d.jpg'),
  '-c:v',
  'libx264',
  '-crf',
  '28',
  '-preset',
  'slow',
  '-pix_fmt',
  'yuv420p',
  '-movflags',
  '+faststart',
  `${out}.mp4`,
);
ff('-i', join(frames, '0000.jpg'), '-q:v', '4', `${out}.jpg`);
console.log(`${out}.mp4`, total, 'cuadros');
