import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const entries: SitemapEntry[] = [
  // 首页 (最高优先级)
  { path: '/', changefreq: 'daily', priority: '1.0' },

  // 12 款核心工具页 (高优先级)
  { path: '/tools/json-formatter/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/base64/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/hash/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/timestamp/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/regex/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/jwt/', changefreq: 'weekly', priority: '0.9' },
  { path: '/tools/diff/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tools/generator/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tools/html-entity/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tools/cron/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tools/http-status/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tools/url-encoder/', changefreq: 'weekly', priority: '0.8' },

  // 指南与技术教程
  { path: '/guides/', changefreq: 'weekly', priority: '0.8' },
  { path: '/guides/json-validation/', changefreq: 'monthly', priority: '0.7' },
  { path: '/guides/base64-url-safe/', changefreq: 'monthly', priority: '0.7' },
  { path: '/guides/unix-timezone/', changefreq: 'monthly', priority: '0.7' },

  // 站点规范与合规页面
  { path: '/about/', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.5' },
  { path: '/privacy/', changefreq: 'monthly', priority: '0.5' },
  { path: '/terms/', changefreq: 'monthly', priority: '0.5' },
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().split('T')[0];
  const baseUrl = siteConfig.url.replace(/\/+$/, '');

  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${baseUrl}${entry.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
