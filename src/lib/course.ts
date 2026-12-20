import type { CollectionEntry } from 'astro:content';
type Course = CollectionEntry<'courses'>['data'];

export function totals(c: Course) {
  const stay = c.stops.reduce((s, x) => s + x.stayMin, 0);
  const move = c.stops.reduce((s, x) => s + x.walkToNextMin, 0);
  const budget = c.stops.reduce((s, x) => s + x.budgetKrw, 0);
  return { stay, move, total: stay + move, budget };
}

export function addMin(hhmm: string, min: number) {
  const [h, m] = hhmm.split(':').map(Number);
  const t = h * 60 + m + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

export function hoursLabel(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export const krw = (n: number) => `₩${n.toLocaleString('en-US')}`;
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Seoul' });

// 운영 빌드에서는 published만, 로컬 미리보기에서는 draft도 보여줌
export const visible = (status: string) => status === 'published' || import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === '1';
