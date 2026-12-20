// 순수 계산 함수 (스키마 검사와 화면이 같이 씁니다).
type StopTimes = { stayMin: number; walkToNextMin: number; budgetKrw?: number };

export function courseTotals(stops: StopTimes[]) {
  const stay = stops.reduce((s, x) => s + x.stayMin, 0);
  const move = stops.reduce((s, x) => s + x.walkToNextMin, 0);
  const budget = stops.reduce((s, x) => s + (x.budgetKrw ?? 0), 0);
  return { stay, move, total: stay + move, budget };
}

export function addMin(hhmm: string, min: number) {
  const [h, m] = hhmm.split(':').map(Number);
  const t = h * 60 + m + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

// 장소별 시작·끝 시각
export function schedule(startTime: string, stops: StopTimes[]) {
  let clock = startTime;
  return stops.map((s) => {
    const start = clock;
    const end = addMin(start, s.stayMin);
    clock = addMin(end, s.walkToNextMin);
    return { start, end };
  });
}
