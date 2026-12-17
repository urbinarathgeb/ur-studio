// Indicaciones para buscadores. La versión de prueba no se indexa; en producción, todo, con el mapa
// del sitio.
import type { APIRoute } from 'astro';
import { isPreview } from '../data/home';

export const GET: APIRoute = ({ site }) => {
  const body = isPreview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
