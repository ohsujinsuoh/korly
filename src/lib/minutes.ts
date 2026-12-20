// 순수 계산 함수 (스키마 검사와 화면이 같이 씁니다).
// scenicWalk가 있는 걷기는 '구경하며 걷는 코스의 일부'라서 이동(move)이 아니라 활동(scenic)으로 셉니다.
type StopTimes = { stayMin: number; walkToNextMin: number; budgetKrw?: number; scenicWalk?: unknown };

export function courseTotals(stops: StopTimes[]) {
  const stay = stops.reduce((s, x) => s + x.stayMin, 0);
  const walk = stops.reduce((s, x) => s + x.walkToNextMin, 0);
  const scenic = stops.reduce((s, x) => s + (x.scenicWalk ? x.walkToNextMin : 0), 0);
  const move = walk - scenic;
  const budget = stops.reduce((s, x) => s + (x.budgetKrw ?? 0), 0);
  return { stay, move, scenic, walk, total: stay + walk, budget };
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
