// 코스의 모든 장소가 함께 여는 요일과, 하나라도 쉬는 날짜를 계산합니다 (코스 첫 화면 요약용).
import type { Lang } from '../i18n/ui';

export const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
export type Weekday = (typeof WEEKDAYS)[number];
type DateRange = { from: string; to: string }; // 'YYYY-MM-DD'

const DAY_NAMES: Record<Lang, string[]> = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ko: ['월', '화', '수', '목', '금', '토', '일'],
};
const RANGE_MARK: Record<Lang, string> = { en: '–', ko: '~' };

// 모두 여는 요일. 휴무 요일을 확인 못 한 장소(closedWeekdays 없음)가 있으면 undefined → 화면에 표시하지 않음
export function commonOpenDays(places: { closedWeekdays?: Weekday[] }[]): Weekday[] | undefined {
  if (places.some((p) => !p.closedWeekdays)) return undefined;
  return WEEKDAYS.filter((day) => places.every((p) => !p.closedWeekdays!.includes(day)));
}

// ['thu','fri','sat','sun'] → "Thu–Sun". 떨어진 요일은 쉼표로 이음
export function weekdaysLabel(days: Weekday[], lang: Lang) {
  const runs: number[][] = [];
  for (const i of days.map((d) => WEEKDAYS.indexOf(d))) {
    const last = runs.at(-1);
    if (last && last.at(-1) === i - 1) last.push(i);
    else runs.push([i]);
  }
  const name = (i: number) => DAY_NAMES[lang][i];
  return runs
    .map((r) => (r.length > 2 ? `${name(r[0])}${RANGE_MARK[lang]}${name(r.at(-1)!)}` : r.map(name).join(', ')))
    .join(', ');
}

// 장소들의 특정 휴무 날짜를 겹치는 것끼리 합침
export function mergedClosures(places: { closedDates: DateRange[] }[]): DateRange[] {
  const merged: DateRange[] = [];
  for (const r of places.flatMap((p) => p.closedDates).sort((a, b) => a.from.localeCompare(b.from))) {
    const last = merged.at(-1);
    if (last && r.from <= last.to) last.to = r.to > last.to ? r.to : last.to;
    else merged.push({ ...r });
  }
  return merged;
}

export function dateRangeLabel({ from, to }: DateRange, lang: Lang) {
  const day = (d: string) =>
    new Date(`${d}T12:00:00+09:00`).toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Seoul' });
  return from === to ? day(from) : `${day(from)}${RANGE_MARK[lang]}${day(to)}`;
}
