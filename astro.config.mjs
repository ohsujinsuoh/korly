// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 주소가 정해지면 SITE_URL / BASE_PATH 로 넣습니다.
export default defineConfig({
  site: process.env.SITE_URL || 'https://ohsujinsuoh.github.io',
  base: process.env.BASE_PATH || '/korly',
  trailingSlash: 'always',
});
