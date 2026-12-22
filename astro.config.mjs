// @ts-check
import { defineConfig } from 'astro/config';

// 기본 = 정식 주소 korlytrip.com (Cloudflare Pages). src/config/site.ts 의 primaryUrl 과 같게 유지.
// 예전 GitHub Pages 주소는 배포 설정에서 SITE_URL / BASE_PATH 를 넣어 만듭니다.
export default defineConfig({
  site: process.env.SITE_URL || 'https://korlytrip.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
