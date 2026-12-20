// 코스 지도용 데이터: 장소 위치·지도 이름과 걷는 길(구간별). 그리는 일은 components/RouteMap.astro가 합니다.
import type { ResolvedCourse } from './course';
import type { Lang } from '../i18n/ui';

type LatLng = [number, number];

export function routeMapData(c: ResolvedCourse, lang: Lang) {
  if (!c.stops.every((s) => s.location)) return null; // 좌표가 다 있어야 지도 표시
  const at = (i: number) => c.stops[i].location as LatLng;
  return {
    stops: c.stops.map((s, i) => ({ at: at(i), label: (s.mapLabel ?? s.name)[lang] })),
    // 구경하며 걷는 구간(scenicWalk)은 굵은 실선, 나머지는 점선
    legs: c.stops.slice(0, -1).map((s, i) => ({ scenic: Boolean(s.scenicWalk), points: [at(i), ...s.routeToNext, at(i + 1)] })),
  };
}
