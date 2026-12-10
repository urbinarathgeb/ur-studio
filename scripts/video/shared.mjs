// Lo común a la captura y al render: el proyecto, la carpeta de trabajo y Playwright.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const here = dirname(fileURLToPath(import.meta.url));
export const site = join(here, '..', '..');

export async function load() {
  const [id, variant] = process.argv.slice(2);
  if (!id || !variant) throw new Error('Uso: <proyecto> <escritorio|movil>');
  const project = (await import(join(here, 'projects', `${id}.mjs`))).default;
  const config = project.variants[variant];
  if (!config) throw new Error(`${id} no tiene la variante ${variant}`);
  const work = join(site, '.cache', 'video', `${id}-${variant}`);
  mkdirSync(work, { recursive: true });
  return { id, variant, project, config, work };
}

// playwright-core del proyecto o, si no está, la ruta de PLAYWRIGHT_CORE.
export function chromium() {
  const require = createRequire(import.meta.url);
  const from = process.env.PLAYWRIGHT_CORE || 'playwright-core';
  return require(from).chromium;
}
