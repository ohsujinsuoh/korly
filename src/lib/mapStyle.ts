// 지도 바탕 스타일 바꾸기: OpenFreeMap 기본 스타일에서 글자·건물·경계를 빼고 길만 펜 선처럼 남깁니다 (B 잉크 선화).
// 색은 tokens.css 값을 받아 씁니다.
export type MapColors = { paper: string; road: string; roadMajor: string; water: string };

type Layer = { id: string; type: string; paint?: Record<string, unknown>; [k: string]: unknown };
type Style = { layers: Layer[]; [k: string]: unknown };

const DROP = /boundary|aeroway|ice|glacier|tunnel|pier|path|dashline|railway|building/;

export function inkStyle(base: Style, c: MapColors): Style {
  const layers = base.layers
    .filter((l) => l.type !== 'symbol' && !DROP.test(l.id))
    .map((l) => {
      const paint = { ...(l.paint ?? {}) };
      if (l.type === 'background') paint['background-color'] = c.paper;
      if (l.type === 'fill') {
        paint['fill-color'] = /water/.test(l.id) ? c.water : c.paper;
        paint['fill-opacity'] = 1;
        delete paint['fill-outline-color'];
      }
      if (l.type === 'line') {
        paint['line-color'] = /water/.test(l.id) ? c.water : /minor/.test(l.id) ? c.road : c.roadMajor;
      }
      return { ...l, paint };
    });
  return { ...base, layers };
}
