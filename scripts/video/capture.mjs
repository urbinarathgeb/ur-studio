// Recorre los momentos del sitio y guarda una captura a doble resolución de cada uno, con la caja del detalle.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, load } from './shared.mjs';

const { project, config, work } = await load();
const browser = await chromium().launch();
const shots = [];
for (const shot of config.shots) {
  // Cada toma parte de una página recién cargada, sin el estado de la anterior.
  const page = await browser.newPage({
    viewport: config.viewport,
    deviceScaleFactor: 2,
    isMobile: !!config.mobile,
    hasTouch: !!config.mobile,
  });
  await page.goto(project.url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const found = await shot.run(page, config);
  const targets = Array.isArray(found) ? found : [found];
  const target = targets[0];
  // Las cajas se miden antes de la secuencia: los elementos pueden cambiar o desaparecer.
  const boxes = [];
  for (const t of targets) {
    const b = await t.boundingBox();
    boxes.push({ x: b.x, y: b.y, w: b.width, h: b.height });
  }
  const images = [];
  const snap = async (name) => {
    await page.screenshot({ path: join(work, `${name}.png`) });
    images.push(`${name}.png`);
  };
  if (shot.sequence) {
    // Una secuencia propia: la toma decide cuándo capturar (por ejemplo, jugar una jugada).
    let n = 0;
    await shot.sequence(page, () => snap(`${shot.name}-${n++}`), targets);
  } else if (shot.typing) {
    await target.click();
    const steps = [0, 0.3, 0.6, 0.85, 1].map((k) =>
      shot.typing.slice(0, Math.round(shot.typing.length * k)),
    );
    for (const [i, text] of steps.entries()) {
      await target.fill(text);
      await page.waitForTimeout(120);
      await snap(`${shot.name}-${i}`);
    }
  } else {
    await snap(shot.name);
  }
  shots.push({ name: shot.name, images, zoom: shot.zoom, move: shot.move, boxes });
  console.log(
    shot.name,
    shot.move,
    boxes.map((b) => [b.x, b.y, b.w, b.h].map(Math.round).join(',')).join(' | '),
  );
  await page.close();
}
await browser.close();
writeFileSync(join(work, 'shots.json'), JSON.stringify(shots, null, 1));
