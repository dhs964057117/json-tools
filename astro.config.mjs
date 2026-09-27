import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // 生产环境正式自定义域名
  site: 'https://json.suanss.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
