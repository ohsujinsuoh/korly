// 코스 표시용 함수. 화면 파일에는 계산·포맷 로직을 두지 않습니다.
import type { CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { UI, PUBLIC_LANG } from '../i18n/ui';

export type Course = CollectionEntry<'courses'>;
export type CourseData = Course['data'];
export type Place = CollectionEntry<'places'>['data'];
type CourseStop = CourseData['stops'][number];
// 화면에서 쓰는 장소 한 곳 = 장소 파일 + 이 코스에서의 순서 정보
export type Stop = Omit<CourseStop, 'place'> & Place & { placeId: string };
export type ResolvedCourse = Omit<CourseData, 'stops'> & { stops: Stop[] };

// 코스의 장소 참조를 장소 파일 내용으로 채움
export async function resolveCourse(c: CourseData): Promise<ResolvedCourse> {
  const { getEntry } = await import('astro:content');
  const stops = await Promise.all(
    c.stops.map(async ({ place, ...stop }) => {
      const entry = await getEntry(place);
      if (!entry) throw new Error(`장소 파일이 없습니다: ${place.id}`);
      return { ...entry.data, ...stop, placeId: entry.id };
    }),
  );
  return { ...c, stops };
}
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

export const fmtMonth = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-GB', { month: 'short', year: 'numeric', timeZone: 'Asia/Seoul' });

export const photoCredit = (p: Photo, lang: Lang) => {
  const who = p.source === 'own' ? UI[lang].photoOwn : `${UI[lang].photoBy} ${p.credit} ${UI[lang].withPermission}`;
  return p.takenOn ? `${who} · ${UI[lang].photoTaken} ${fmtMonth(p.takenOn, lang)}` : who;
};

// 공개(영어)는 published만. 수진 님 검토용 미리보기(ko)는 초안(draft)도 보여 줌(예시 코스 제외). 로컬 개발은 전부.
export const isVisible = (lang: Lang) => (c: Course) =>
  c.data.status === 'published' ||
  (lang !== PUBLIC_LANG && !c.data.sample) ||
  import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === '1';

export const byNewest = (a: Course, b: Course) => b.data.checkedOn.getTime() - a.data.checkedOn.getTime();

// 코스 페이지 경로 목록 (언어별 페이지가 함께 씀)
export async function coursePaths(lang: Lang) {
  const { getCollection } = await import('astro:content');
  return (await getCollection('courses', isVisible(lang))).map((course) => ({ params: { id: course.id }, props: { course } }));
}

// 방문일: 날짜면 일까지, '2026-11'처럼 월만 있으면 월까지
export const fmtVisit = (v: Date | string, lang: Lang) =>
  typeof v === 'string' ? fmtMonth(new Date(`${v}-15T00:00:00+09:00`), lang) : fmtDate(v, lang);
