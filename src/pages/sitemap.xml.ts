// Mapa del sitio para buscadores. Son dos páginas, así que se arma a mano, sin dependencias.
// Las direcciones van como las canónicas de cada página (con la barra final).
import type { APIRoute } from 'astro';

const pages = ['/', '/proyectos/'];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
