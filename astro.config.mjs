import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// URL pública: la que se defina a mano o, en Vercel, la de producción del proyecto.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:4321');

export default defineConfig({ site, vite: { plugins: [tailwindcss()] } });
