import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const dist = path.resolve('dist');
const origin = 'https://json.suanss.com';
const htmlFiles = fs.readdirSync(dist, { recursive: true }).filter(file => file.endsWith('.html'));
const canonicals = new Set();
const titles = new Set();
const descriptions = new Set();
const internalLinks = new Set();
const indexedPages = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  const attr = (tag, name) => tag?.match(new RegExp(`${name}="([^"]*)"`))?.[1];
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const metaTags = [...html.matchAll(/<meta\b(?:"[^"]*"|'[^']*'|[^'">])*>/g)].map(match => match[0]);
  const description = attr(metaTags.find(tag => attr(tag, 'name') === 'description'), 'content');
  assert(title && description, `${file}: missing title or description`);
  assert(!titles.has(title), `${file}: duplicate title`);
  assert(!descriptions.has(description), `${file}: duplicate description`);
  titles.add(title); descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${file}: expected one h1`);
  assert(/<link\b[^>]*rel="stylesheet"[^>]*href="\/_astro\/[^"]+\.css"/.test(html), `${file}: missing compiled _astro stylesheet link`);
  assert(!/support@yourdomain\.com|GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE|ca-pub-XXXXXXXXXXXXXXXX/.test(html), `${file}: template placeholder`);
  assert(!/data-ad-slot=|pagead\/js\/adsbygoogle\.js/.test(html), `${file}: ads must stay disabled during review preparation`);
  const canonicalTags = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
  if (file === '404.html') {
    assert(html.includes('content="noindex, follow"'), '404 must be noindex');
    assert.equal(canonicalTags.length, 0, '404 must not declare a canonical page');
  } else {
    assert.equal(canonicalTags.length, 1, `${file}: expected one canonical`);
    const canonical = attr(canonicalTags[0][0], 'href');
    const expectedPath = file.replaceAll('\\', '/').replace(/index\.html$/, '');
    assert.equal(canonical, `${origin}/${expectedPath}`, `${file}: canonical differs from final URL`);
    assert(!canonicals.has(canonical), `${file}: duplicate canonical`);
    canonicals.add(canonical); indexedPages.push(canonical);
    assert(html.includes('name="google-adsense-account" content="ca-pub-1351402912518551"'), `${file}: account verification missing`);
  }
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  const classicScripts = [];
  for (const [, attrs, body] of scripts) {
    if (attrs.includes('application/ld+json')) {
      const schema = JSON.parse(body);
      assert(schema['@context'] === 'https://schema.org', `${file}: invalid JSON-LD context`);
      assert(!schema.potentialAction, `${file}: unsupported search action`);
    } else if (!attrs.includes('type="module"') && !attrs.includes('src=')) {
      classicScripts.push(body);
    }
  }
  new vm.Script(classicScripts.join('\n;\n'), { filename: file });
  for (const match of html.matchAll(/(?:href|src)="(\/[^"<>]*)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), origin);
    if (url.origin !== origin) continue;
    internalLinks.add(url.pathname);
    const target = path.join(dist, decodeURIComponent(url.pathname));
    assert(fs.existsSync(target) || fs.existsSync(path.join(target, 'index.html')), `${file}: broken internal link ${url.pathname}`);
  }
  if (file.startsWith(`tools${path.sep}`) || file.startsWith('tools/')) assert(html.includes('id="tool-help-title"'), `${file}: missing tool help`);
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
assert(sitemap.includes('<urlset ') && !sitemap.includes('<sitemapindex'), 'primary sitemap must directly list canonical pages');
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'duplicate sitemap URL');
assert.deepEqual(sitemapUrls.sort(), indexedPages.sort(), 'sitemap and indexable HTML must match');
assert(!sitemap.includes('<lastmod>'), 'do not invent modification dates on every build');
const redirects = fs.readFileSync(path.join(dist, '_redirects'), 'utf8');
for (const legacy of ['/sitemap-0.xml', '/sitemap-index.xml']) {
  assert(redirects.split(/\r?\n/).some(line => {
    const [source, target, status] = line.trim().split(/\s+/);
    return source === legacy && target === '/sitemap.xml' && status === '301';
  }), `${legacy}: preserve the previously submitted sitemap entry`);
}
assert(fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes(`Sitemap: ${origin}/sitemap.xml`));
assert(fs.readFileSync(path.join(dist, 'ads.txt'), 'utf8').includes('google.com, pub-1351402912518551, DIRECT, f08c47fec0942fa0'));
console.log(`SEO audit passed: ${indexedPages.length} indexable pages, ${internalLinks.size} internal destinations, unique metadata, valid JSON-LD, no broken links or conflicting classic scripts.`);
