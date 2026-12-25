// 크롤러 안내 (내용은 lib/seo.ts)
import { robotsTxt } from '../lib/seo';
export const GET = () => new Response(robotsTxt(), { headers: { 'Content-Type': 'text/plain' } });
