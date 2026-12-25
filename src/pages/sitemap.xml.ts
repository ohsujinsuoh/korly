// 검색엔진용 사이트맵 (내용은 lib/seo.ts)
import { sitemapXml } from '../lib/seo';
export const GET = async () => new Response(await sitemapXml(), { headers: { 'Content-Type': 'application/xml' } });
