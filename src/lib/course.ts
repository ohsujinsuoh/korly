// 코스 표시용 함수. 화면 파일에는 계산·포맷 로직을 두지 않습니다.
import type { CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { UI } from '../i18n/ui';

export type Course = CollectionEntry<'courses'>;
export type CourseData = Course['data'];
export type Stop = CourseData['stops'][number];
export type Photo = NonNullable<CourseData['cover']>;
export type Text = { ko: string; en: string };

export { courseTotals, schedule, addMin } from './minutes';

export function hoursLabel(min: number, lang: Lang) {
  const h = Math.floor(min / 60), m = min % 60;
  if (lang === 'ko') return m ? `${h}시간 ${m}분` : `${h}시간`;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export const krw = (n: number) => `₩${n.toLocaleString('en-US')}`;

export const fmtDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Seoul' });

const fmtMonth = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-GB', { month: 'short', year: 'numeric', timeZone: 'Asia/Seoul' });

export const photoCredit = (p: Photo, lang: Lang) => {
  const who = p.source === 'own' ? UI[lang].photoOwn : `${UI[lang].photoBy} ${p.credit} ${UI[lang].withPermission}`;
  return p.takenOn ? `${who} · ${UI[lang].photoTaken} ${fmtMonth(p.takenOn, lang)}` : who;
};

// 운영 빌드에서는 published만, 로컬 미리보기에서는 draft도 보여줌
export const isVisible = (c: Course) =>
  c.data.status === 'published' || import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === '1';

export const byNewest = (a: Course, b: Course) => b.data.checkedOn.getTime() - a.data.checkedOn.getTime();

// 코스 페이지 경로 목록 (언어별 페이지가 함께 씀)
export async function coursePaths() {
  const { getCollection } = await import('astro:content');
  return (await getCollection('courses', isVisible)).map((course) => ({ params: { id: course.id }, props: { course } }));
}
