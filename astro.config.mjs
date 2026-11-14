import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // 生产环境正式自定义域名
  site: 'https://json.suanss.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  }
});
