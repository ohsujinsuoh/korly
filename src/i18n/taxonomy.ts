// 분류 체계 (기준 문서 4장). 스키마와 화면이 같은 목록을 씁니다.
import type { Lang } from './ui';

export const CATEGORIES = ['Food & Cafe', 'Shopping', 'Hands-on', 'Beauty & Self-care', 'Walk & Views'] as const;
export const MOODS = ['Trendy', 'Slow & Quiet'] as const;
export type Category = (typeof CATEGORIES)[number];
export type Mood = (typeof MOODS)[number];

const KO: Record<Category | Mood, string> = {
  'Food & Cafe': '맛집·카페', Shopping: '쇼핑', 'Hands-on': '체험', 'Beauty & Self-care': '뷰티·셀프케어', 'Walk & Views': '산책·풍경',
  Trendy: '트렌디', 'Slow & Quiet': '여유·조용',
};
export const termLabel = (term: Category | Mood, lang: Lang) => (lang === 'ko' ? KO[term] : term);
