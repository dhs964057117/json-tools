import type { APIRoute } from 'astro';
import { tools, siteConfig } from '../config/site';

export const GET: APIRoute = () => {
  const pages = [
    '',
    'about',
    'contact',
    'privacy',
    'terms',
    ...tools.map(t => t.slug)
  ];

  const today = new Date().toISOString().split('T')[0];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => {
    const loc = p ? `${siteConfig.url}/${p}/` : `${siteConfig.url}/`;
    const priority = p === '' ? '1.0' : p.startsWith('tools/') ? '0.9' : '0.6';
    const changefreq = p === '' ? 'daily' : 'weekly';
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
