import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 프로젝트 기준 문서(docs/project-brief.md) 4장 "제품" 규칙을 그대로 검사합니다.
// 규칙을 어기는 코스 파일이 있으면 사이트 빌드가 실패해 공개되지 않습니다.

const naverMap = z.string().url().refine((u) => /naver\.(me|com)/.test(u), {
  message: '지도 링크는 네이버지도(naver.me 또는 map.naver.com)여야 합니다',
});

const alternative = z.object({
  name: z.string(),
  nameKo: z.string(),
  naverMap,
  why: z.string(), // 왜 이 곳이 대안인지 한 줄
});

const stop = z.object({
  name: z.string(),
  nameKo: z.string(),
  kind: z.string(), // e.g. Café, Vintage shop, Nail salon
  stayMin: z.number().int().positive(),
  walkToNextMin: z.number().int().min(0).default(0), // 마지막 장소는 0
  hours: z.string(), // e.g. "11:00–21:00"
  closed: z.string(), // e.g. "Mondays" 또는 "Open daily"
  whatToDo: z.string(),
  whatToOrder: z.string().optional(),
  budgetKrw: z.number().int().min(0),
  reservation: z.enum(['not-needed', 'recommended', 'required']),
  reservationLink: z.string().url().optional(),
  foreignCard: z.enum(['yes', 'no', 'cash-only']),
  englishMenu: z.enum(['yes', 'partial', 'no', 'n/a']),
  naverMap,
  nearestExit: z.string(), // e.g. "Seongsu Stn. Exit 3, 5 min walk"
  koreanCard: z.string(), // 직원·택시 기사에게 보여줄 한글 문장
  koreanCardEn: z.string(), // 그 문장의 영어 뜻
  alternative, // 문 닫았을 때 대안 1곳 (필수)
  // 사진은 가게 허락을 받은 경우에만. 허락 기록(permissionNote)이 없으면 빌드 실패
  photo: z.object({ src: z.string(), credit: z.string(), permissionNote: z.string().min(5) }).optional(),
});

const courses = defineCollection({
  loader: glob({ base: './src/content/courses', pattern: '*.yaml' }),
  schema: z
    .object({
      status: z.enum(['draft', 'published']),
      sample: z.boolean().default(false), // 템플릿용 예시 코스 표시
      title: z.string(),
      hook: z.string(), // 첫 화면 카드에 보이는 한 줄
      neighborhood: z.string(),
      neighborhoodKo: z.string(),
      category: z.enum(['Food & Cafe', 'Shopping', 'Hands-on', 'Beauty & Self-care', 'Walk & Views']),
      mood: z.array(z.enum(['Trendy', 'Slow & Quiet'])).min(1),
      startTime: z.string().regex(/^\d{2}:\d{2}$/),
      bestDays: z.string(), // e.g. "Tue–Sun"
      startPoint: z.string(), // 시작 지하철역·출구
      checkedOn: z.coerce.date(), // 원격 확인 날짜
      testedInPerson: z.boolean().default(false), // 직접 방문했을 때만 true
      sources: z.string(), // 어떤 한국어 자료를 봤는지 (실제 수치만)
      stops: z.array(stop).min(3).max(4),
    })
    .superRefine((c, ctx) => {
      const stay = c.stops.reduce((s, x) => s + x.stayMin, 0);
      const move = c.stops.reduce((s, x) => s + x.walkToNextMin, 0);
      const total = stay + move;
      if (total < 180 || total > 300) {
        ctx.addIssue({ code: 'custom', message: `총 소요 ${total}분: 3~5시간(180~300분)이어야 합니다` });
      }
      if (move > total * 0.2) {
        ctx.addIssue({ code: 'custom', message: `이동 ${move}분이 전체의 20%를 넘습니다` });
      }
      c.stops.forEach((s, i) => {
        if (s.reservation !== 'not-needed' && !s.reservationLink) {
          ctx.addIssue({ code: 'custom', message: `${i + 1}번째 장소: 예약이 필요하면 예약 링크를 넣어야 합니다` });
        }
      });
    }),
});

export const collections = { courses };
