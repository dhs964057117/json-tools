import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

// 保留 Search Console 已提交的入口，URL 清单只由 @astrojs/sitemap 生成。
export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${siteConfig.url}/sitemap-0.xml</loc></sitemap></sitemapindex>`,
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
);
