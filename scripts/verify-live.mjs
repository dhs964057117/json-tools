import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const origin = 'https://json.suanss.com';
async function get(path, options = {}) {
  const response = await fetch(`${origin}${path}`, { ...options, signal: AbortSignal.timeout(25_000) });
  return { response, body: await response.text() };
}

const { response, body } = await get('/sitemap.xml');
assert.equal(response.status, 200);
assert.equal(response.url, `${origin}/sitemap.xml`, 'primary sitemap should not redirect');
assert(body.includes('<urlset ') && !body.includes('<sitemapindex'), 'primary sitemap directly lists pages');
assert(!body.includes('<lastmod>'), 'build time must not be published as every page modification date');
for (const legacy of ['/sitemap-0.xml', '/sitemap-index.xml']) {
  const { response: redirect } = await get(legacy, { redirect: 'manual' });
  assert.equal(redirect.status, 301, legacy);
  assert.equal(redirect.headers.get('location'), '/sitemap.xml', legacy);
}
const urls = [...body.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const localMap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const expected = [...localMap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert(expected.length > 0, 'build the site before checking production');
assert.deepEqual([...urls].sort(), expected.sort(), 'live URLs must match the built sitemap');
// 限制并发，核对 sitemap 中的最终网址都可公开读取。
for (let offset = 0; offset < urls.length; offset += 4) {
  await Promise.all(urls.slice(offset, offset + 4).map(async url => {
    assert.equal(new URL(url).origin, origin);
    const { response: page, body: html } = await get(new URL(url).pathname);
    assert.equal(page.status, 200, url);
    assert.equal(page.url, url, `sitemap URL should not redirect: ${url}`);
    assert(html.includes(`rel="canonical" href="${url}"`), `wrong canonical: ${url}`);
    assert(!/noindex/.test(html.match(/<meta name="robots"[^>]*>/)?.[0] || ''), `noindex: ${url}`);
  }));
}
for (const path of ['/robots.txt', '/sitemap.xml', '/sitemap-index.xml', '/ads.txt', '/og-image.png']) {
  const { response } = await get(path);
  assert.equal(response.status, 200, path);
}
const missing = await get('/no-such-page-seo-audit');
assert.equal(missing.response.status, 404);
assert(missing.body.includes('content="noindex, follow"'));
const googlebot = await get('/', { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' } });
assert.equal(googlebot.response.status, 200);
assert(googlebot.body.includes('从具体问题开始'));
console.log(`Live verification passed: ${urls.length} canonical pages return 200, robots/sitemaps/ads.txt/share image available, missing URL returns 404 + noindex, Googlebot User-Agent returns content. This does not verify Google's actual crawler IPs; use Search Console live inspection for that.`);
