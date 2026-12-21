// 측정 이벤트 이름은 이 목록에서만 씁니다 (오타 방지, README 목록과 동일).
export const EVENTS = {
  openCourse: 'open-course',
  shareCourse: 'share-course',
  copyLink: 'copy-link',
  naverMap: 'naver-map',
  nextMap: 'next-map',
  koreanCard: 'korean-card',
  koreanCardAudio: 'korean-card-audio',
  reserve: 'reserve',
  planBMap: 'planb-map',
  followInstagram: 'follow-instagram',
  followTiktok: 'follow-tiktok',
  contactCollab: 'contact-collab',
} as const;
type EventName = (typeof EVENTS)[keyof typeof EVENTS];

// <a {...track(EVENTS.naverMap, { course: id, stop: 1 })}> 처럼 씁니다.
export function track(name: EventName, data: Record<string, string | number> = {}) {
  const attrs: Record<string, string> = { 'data-umami-event': name };
  for (const [k, v] of Object.entries(data)) attrs[`data-umami-event-${k}`] = String(v);
  return attrs;
}
