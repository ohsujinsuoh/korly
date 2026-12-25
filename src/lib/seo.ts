// 검색엔진·AI가 읽는 것: 사이트맵, robots.txt, llms.txt, 구조화 데이터(JSON-LD).
// 공개 언어(en)의 공개 코스만 내보냅니다. /ko 미리보기는 검색 제외라 여기 넣지 않습니다.
import { SITE } from '../config/site';
import { PUBLIC_LANG, UI } from '../i18n/ui';
import { courseTotals, schedule, hoursLabel, isVisible, byNewest, type Course, type ResolvedCourse } from './course';
import { home, coursePath, aboutPath, canonicalUrl } from './paths';

const lang = PUBLIC_LANG;
const abs = (path: string) => canonicalUrl(path);

export async function publicCourses() {
  const { getCollection } = await import('astro:content');
  return (await getCollection('courses', isVisible(lang))).filter((c) => !c.data.sample).sort(byNewest);
}

export async function sitemapXml() {
  const courses = await publicCourses();
  const latest = courses[0]?.data.checkedOn;
  const urls = [
    { loc: abs(home(lang)), lastmod: latest },
    { loc: abs(aboutPath(lang)) },
    ...courses.map((c) => ({ loc: abs(coursePath(lang, c.id)), lastmod: c.data.checkedOn })),
  ];
  const day = (d?: Date) => (d ? `<lastmod>${d.toISOString().slice(0, 10)}</lastmod>` : '');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${day(u.lastmod)}</url>`)
    .join('\n')}\n</urlset>\n`;
}

// 검색·AI 학습 봇 모두 허용 (운영자 결정 2026-12-25), 한국어 미리보기만 제외
export function robotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /ko/\n\nSitemap: ${abs(`${home(lang)}sitemap.xml`)}\n`;
}

// AI 도구용 요약 (llmstxt.org 형식)
export async function llmsTxt() {
  const t = UI[lang];
  const courses = await publicCourses();
  const lines = [`# ${SITE.name}`, '', `> ${t.heroBody}`, '', '## Courses', ''];
  for (const c of courses) {
    const tot = courseTotals(c.data.stops);
    lines.push(`- [${c.data.title[lang]}](${abs(coursePath(lang, c.id))}): ${c.data.hook[lang]} (${hoursLabel(tot.total, lang)}, starts ${c.data.startTime}, ${c.data.neighborhood[lang]})`);
  }
  lines.push('', '## About', '', `- [About ${SITE.name}](${abs(aboutPath(lang))})`, '');
  return lines.join('\n');
}

// 코스 = 여행 일정(TouristTrip), 장소 = 순서가 있는 목록(ItemList)
export function courseJsonLd(course: Course, c: ResolvedCourse, image?: string) {
  const times = schedule(c.startTime, c.stops);
  const url = abs(coursePath(lang, course.id));
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: c.title[lang],
    description: c.hook[lang],
    url,
    ...(image && { image: new URL(image, SITE.primaryUrl).href }),
    inLanguage: lang,
    touristType: 'Women in their 20s and 30s visiting Seoul',
    provider: { '@type': 'Organization', name: SITE.name, url: SITE.primaryUrl, sameAs: [SITE.instagram] },
    dateModified: c.checkedOn.toISOString().slice(0, 10),
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: c.stops.length,
      itemListElement: c.stops.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': s.whatToOrder ? 'FoodEstablishment' : 'TouristAttraction',
          name: s.name[lang],
          alternateName: s.name.ko,
          description: s.about[lang],
          ...(s.location && { geo: { '@type': 'GeoCoordinates', latitude: s.location[0], longitude: s.location[1] } }),
          address: { '@type': 'PostalAddress', addressLocality: s.neighborhood?.[lang] ?? 'Seoul', addressRegion: 'Seoul', addressCountry: 'KR' },
          hasMap: s.naverMap,
        },
        description: `${times[i].start}–${times[i].end}`,
      })),
    },
  };
}

// 첫 화면: 사이트와 운영 브랜드
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.primaryUrl,
    description: UI[lang].heroBody,
    inLanguage: lang,
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.primaryUrl, sameAs: [SITE.instagram] },
  };
}
