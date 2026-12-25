// AI 도구용 사이트 요약 (내용은 lib/seo.ts)
import { llmsTxt } from '../lib/seo';
export const GET = async () => new Response(await llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
