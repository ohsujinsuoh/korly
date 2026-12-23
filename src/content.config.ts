import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, MOODS } from './i18n/taxonomy';
import { courseTotals } from './lib/minutes';
import { WEEKDAYS } from './lib/openDays';

// 코스 파일 규칙. 기준 문서(docs/project-brief.md) 4장 "제품"을 그대로 검사합니다.
// 어기는 코스 파일이 있으면 빌드가 실패해 공개되지 않습니다.

// 사람이 읽는 문장은 모두 한국어(ko, 원본)와 영어(en, 공개용)를 함께 씁니다.
// 한쪽이라도 비면 빌드 실패 → 번역 누락이 공개되지 않습니다.
const text = z.object({ ko: z.string().min(1), en: z.string().min(1) });

// 지도 좌표 [위도, 경도]. 지도 앱에서 장소를 길게 눌러 나오는 값을 그대로 씁니다.
const latLng = z.tuple([z.number().min(33).max(39), z.number().min(124).max(132)]);

const naverMap = z.string().url().refine((u) => /naver\.(me|com)/.test(u), {
  message: '지도 링크는 네이버지도(naver.me 또는 map.naver.com)여야 합니다',
});

const alternativeSchema = z.object({ name: text, naverMap, why: text });

// 사진: 직접 찍은 사진(own)은 바로 사용. 남의 사진(permitted)은 출처와 허락 기록이 없으면 빌드 실패.
// 파일은 코스 파일 옆 같은 이름 폴더에 두고 상대경로로 적습니다. 예: ./seochon/cover.jpg
const photoSchema = (image: () => z.ZodTypeAny) =>
  z
    .object({
      src: image(),
      alt: text, // 화면낭독기용 설명 + 검색용
      source: z.enum(['own', 'permitted']).default('own'),
      credit: z.string().optional(),
      permissionNote: z.string().optional(), // 언제, 누구에게, 어떻게 허락받았는지
      takenOn: z.coerce.date().optional(), // 찍은 날짜. 오래된 사진이면 꼭 적기 → 사진 아래에 "2024년 12월"처럼 표시
    })
    .refine((p) => p.source === 'own' || (p.credit && (p.permissionNote?.length ?? 0) >= 5), {
      message: '남의 사진(permitted)은 credit과 permissionNote(허락 기록)가 필요합니다',
    });

// 장소 1곳 = 파일 1개 (src/content/places/*.yaml). 여러 코스가 같은 장소를 불러 씁니다.
// 영업시간·결제·지도처럼 "장소에 대한 사실"은 여기에만 적습니다.
const places = defineCollection({
  loader: glob({ base: './src/content/places', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z
      .object({
        name: text, // ko는 한글 상호(외국인에게도 같이 보여 줌)
        mapLabel: text.optional(), // 코스 지도에 번호 옆으로 적는 짧은 이름 (없으면 name)
        kind: text, // 카페, 편집숍 등
        neighborhood: text, // 동네 (필터용)
        about: text, // 어떤 곳인지, 왜 가는지
        hours: z.string(), // "11:00–21:00"
        closed: text, // "월요일 휴무" / "Mondays"
        // 코스 첫 화면 "여는 날" 계산용. closed 문장과 같은 내용이어야 함.
        // 매일 열면 [], 확인 못 했으면 적지 않음 → 그 장소가 든 코스는 "여는 날"을 보여 주지 않음
        closedWeekdays: z.array(z.enum(WEEKDAYS)).optional(),
        // 정기 휴무 말고 쉬는 날짜 (예: 연말). 하루면 from과 to를 같게
        closedDates: z
          .array(
            z
              .object({ from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) })
              .refine((r) => r.from <= r.to, { message: 'closedDates는 from이 to보다 늦을 수 없습니다' }),
          )
          .default([]),
        reservation: z.enum(['not-needed', 'recommended', 'required']),
        reservationLink: z.string().url().optional(),
        foreignCard: z.enum(['yes', 'no', 'cash-only', 'unknown', 'n/a']), // n/a = 결제할 일이 없는 곳(성당 등), unknown = 아직 확인 못 함(화면에 그대로 표시)
        englishMenu: z.enum(['yes', 'partial', 'no', 'n/a', 'unknown']),
        naverMap,
        nearestExit: text,
        location: latLng.optional(), // 지도에 찍을 위치 (코스의 모든 장소에 있어야 지도가 보임)
        koreanCard: z.string(), // 직원·택시 기사에게 보여줄 한글 문장
        koreanCardEn: z.string(), // 그 문장의 영어 뜻
        // 문 닫았을 때 대안 (필수). 1곳이면 그대로, 2곳이면 목록으로 적음 → 화면에서는 항상 목록으로 다룸
        alternative: z
          .union([alternativeSchema, z.array(alternativeSchema).min(1).max(2)])
          .transform((a) => (Array.isArray(a) ? a : [a])),
        photos: z.array(photoSchema(image)).max(3).default([]), // 장소 사진 최대 3장
        checkedOn: z.coerce.date(), // 이 장소 정보를 마지막으로 확인한 날
      })
      .refine((p) => p.reservation === 'not-needed' || Boolean(p.reservationLink), {
        message: '예약이 필요/권장이면 reservationLink가 필요합니다',
      }),
});

// 코스 안의 한 순서: 어느 장소를, 얼마나 머물고, 이 코스에서 무엇을 하는지 + 다음 장소 가는 길
const stopSchema = (photo: ReturnType<typeof photoSchema>) =>
  z.object({
    place: reference('places'), // 장소 파일 이름 (예: patisserie-decide)
    stayMin: z.number().int().positive(),
    whatToDo: text.optional(), // 이 코스에서만 하는 것 (장소 소개는 장소 파일의 about)
    whatToOrder: text.optional(),
    // 말머리 3종(12-20 결정): try = 할 것·주문할 것, seoul-girls = 후기로 확인된 2030 습관만, i-did = 운영자가 직접 해본 것만
    tips: z.array(z.object({ kind: z.enum(['try', 'seoul-girls', 'i-did']), text })).max(3).default([]),
    budgetKrw: z.number().int().min(0), // 이 코스에서 쓰는 돈 (budgetPeople 기준)
    walkToNextMin: z.number().int().min(0).default(0), // 마지막 장소는 0
    // 다음 장소까지 걷는 길 자체가 구경거리일 때 그 길 설명. 이동 20% 계산에서 빠지고 활동으로 셉니다.
    scenicWalk: text.optional(),
    walkNote: text.optional(), // 보통 걷기 구간에 붙이는 한 줄 소개 (예: 조용한 주택가 골목)
    routeToNext: z.array(latLng).default([]), // 다음 장소까지 실제로 걷는 길의 꺾이는 지점들
    walkPhotos: z.array(photo).max(3).default([]), // 다음 장소 가는 길 사진
  });

const courses = defineCollection({
  loader: glob({ base: './src/content/courses', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z
      .object({
        status: z.enum(['draft', 'published']),
        sample: z.boolean().default(false), // 템플릿용 예시 코스 표시
        title: text,
        hook: text, // 첫 화면 카드에 보이는 한 줄
        neighborhood: text,
        category: z.enum(CATEGORIES),
        mood: z.array(z.enum(MOODS)).min(1),
        startTime: z.string().regex(/^\d{2}:\d{2}$/),
        bestDays: text,
        startPoint: text, // 시작 지하철역·출구
        checkedOn: z.coerce.date(), // 원격 확인 날짜
        testedInPerson: z.boolean().default(false), // 직접 방문했을 때만 true
        // 직접 방문한 날짜. 날짜를 모르면 '2026-11'처럼 월까지만 (화면에도 월까지만 표시)
        visitedOn: z.string().regex(/^\d{4}-\d{2}$/, '방문 날짜는 월까지만 (예: 2026-12)').optional(), // 공개 운영 정책 2: 정확한 날짜는 적지 않음
        sources: text, // 어떤 한국어 자료를 봤는지 (실제 수치만). 기록용, 화면에는 안 보임
        budgetPeople: z.number().int().min(1).default(1), // 예산이 몇 명 기준인지 (예: 케이크 2개·커피 2개 = 2)
        cover: photoSchema(image).optional(), // 대표 사진: 첫 화면 카드·공유 미리보기
        stops: z.array(stopSchema(photoSchema(image))).min(3).max(4),
      })
      .superRefine((c, ctx) => {
        const { move, total } = courseTotals(c.stops);
        if (total < 180 || total > 300) ctx.addIssue({ code: 'custom', message: `총 소요 ${total}분: 3~5시간(180~300분)이어야 합니다` });
        if (move > total * 0.2) ctx.addIssue({ code: 'custom', message: `이동 ${move}분이 전체의 20%를 넘습니다` });
        // 구경하며 걷기: 산책·풍경 코스는 제한 없음, 다른 분류는 전체의 25%까지 (12-20 북촌→명동 코스부터)
        const { scenic } = courseTotals(c.stops);
        if (c.category !== 'Walk & Views' && scenic > total * 0.25)
          ctx.addIssue({ code: 'custom', message: `구경하며 걷기 ${scenic}분이 전체의 25%를 넘습니다 (산책·풍경 코스가 아니면 25%까지)` });
        if (c.stops.some((s) => s.scenicWalk && s.walkToNextMin === 0))
          ctx.addIssue({ code: 'custom', message: 'scenicWalk가 있으면 walkToNextMin이 0보다 커야 합니다' });
        if (!c.testedInPerson && c.stops.some((s) => s.tips.some((x) => x.kind === 'i-did')))
          ctx.addIssue({ code: 'custom', message: "'I did:'는 직접 가 본 코스(testedInPerson)에서만 쓸 수 있습니다" });
        if (c.testedInPerson && !c.visitedOn) ctx.addIssue({ code: 'custom', message: 'testedInPerson이면 visitedOn(방문 날짜)이 필요합니다' });
      }),
});

export const collections = { places, courses };
