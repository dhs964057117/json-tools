import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // 替换为您在 Cloudflare Pages 或自定义的正式域名（影响 sitemap.xml 和 canonical 链接）
  site: 'https://devtool.pages.dev',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
