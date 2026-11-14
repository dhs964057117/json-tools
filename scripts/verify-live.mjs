import assert from 'node:assert/strict';

const origin = 'https://json.suanss.com';
async function get(path, options = {}) {
  const response = await fetch(`${origin}${path}`, { ...options, signal: AbortSignal.timeout(25_000) });
  return { response, body: await response.text() };
}

const { response, body } = await get('/sitemap-0.xml');
assert.equal(response.status, 200);
const urls = [...body.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, 21);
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
