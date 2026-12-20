// 코스 지도 계산: 위도·경도를 화면 좌표(SVG)로 바꿉니다. 지도 타일 없이 동선만 그리는 도식 지도.
import type { CourseData } from './course';

type LatLng = [number, number];
const WIDTH = 360;
const PAD = 28;

export function routeMap(c: CourseData) {
  if (!c.stops.every((s) => s.location)) return null; // 좌표가 다 있어야 지도 표시

  const route: LatLng[] = c.stops.flatMap((s) => [s.location as LatLng, ...s.routeToNext]);
  const all: LatLng[] = [...route, ...c.mapLandmarks.flatMap((l) => [l.at, ...(l.area ?? [])])];
  const lats = all.map((p) => p[0]), lngs = all.map((p) => p[1]);
  const [minLat, maxLat, minLng, maxLng] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];

  // 경도 1도는 위도 1도보다 짧음(서울 기준 약 0.79배) → 비율 보정
  const kx = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
  const spanX = (maxLng - minLng) * kx, spanY = maxLat - minLat;
  const scale = (WIDTH - PAD * 2) / Math.max(spanX, 0.0001);
  const height = Math.round(spanY * scale + PAD * 2);
  const xy = ([lat, lng]: LatLng) => ({
    x: Math.round((PAD + (lng - minLng) * kx * scale) * 10) / 10,
    y: Math.round((PAD + (maxLat - lat) * scale) * 10) / 10,
  });

  // 걷기 구간별 선: 구경하며 걷는 구간(scenicWalk)은 굵게
  const legs = c.stops.slice(0, -1).map((s, i) => {
    const pts = [s.location as LatLng, ...s.routeToNext, c.stops[i + 1].location as LatLng].map(xy);
    return { scenic: Boolean(s.scenicWalk), d: 'M' + pts.map((p) => `${p.x} ${p.y}`).join(' L') };
  });

  return {
    width: WIDTH,
    height,
    legs,
    stops: c.stops.map((s) => xy(s.location as LatLng)),
    // 이름표는 labelSide를 따르고, 없으면 지도 오른쪽 40%일 때 점의 왼쪽에 붙임(잘림 방지)
    landmarks: c.mapLandmarks.map((l) => {
      const p = xy(l.at);
      const box = l.area && { a: xy(l.area[0]), b: xy(l.area[1]) };
      return { ...p, name: l.name, labelLeft: l.labelSide ? l.labelSide === 'left' : p.x > WIDTH * 0.6, area: box && { x: box.a.x, y: box.a.y, w: box.b.x - box.a.x, h: box.b.y - box.a.y } };
    }),
  };
}
