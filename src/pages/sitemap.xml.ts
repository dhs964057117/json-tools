import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

const paths: string[] = [
  // 首页
  '/',

  // 12 款核心工具页
  '/tools/json-formatter/',
  '/tools/base64/',
  '/tools/hash/',
  '/tools/timestamp/',
  '/tools/regex/',
  '/tools/jwt/',
  '/tools/diff/',
  '/tools/generator/',
  '/tools/html-entity/',
  '/tools/cron/',
  '/tools/http-status/',
  '/tools/url-encoder/',

  // 指南与技术教程
  '/guides/',
  '/guides/json-validation/',
  '/guides/json-bigint-precision/',
  '/guides/base64-url-safe/',
  '/guides/unix-timezone/',
  '/guides/jwt-debug-common-errors/',

  // 站点规范与合规页面
  '/about/',
  '/contact/',
  '/privacy/',
  '/terms/',
];

export const GET: APIRoute = () => {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');

  const urlsXml = paths
    .map(
      (pathname) => `  <url>
    <loc>${baseUrl}${pathname}</loc>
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
