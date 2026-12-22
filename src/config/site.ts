// 사이트 전체 설정: 브랜드·계정·주소는 이 파일에만 둡니다.
export const SITE = {
  primaryUrl: 'https://korlytrip.com', // 정식 주소 (12-22 구입, Cloudflare). 검색엔진에 알려 주는 대표 주소
  name: 'Korly', // 결정 12-20: Korly (콜리), "Korea locally"
  instagram: 'https://www.instagram.com/korly.trip/', // @korly.trip (2026-12-20 생성)
  tiktok: '',
  contactEmail: 'korlytrip@gmail.com', // 협업 문의용
  themeColor: '#FAF7F0', // 브라우저 상단 색. styles/tokens.css 의 --paper 와 같게 유지
  // 코스 지도 바탕: OpenFreeMap 벡터 지도(무료·키 없음·상업 사용 가능, 출처 표기 필수 https://openfreemap.org/quick_start/)
  // 색은 lib/mapStyle.ts가 tokens.css의 --map-* 값으로 바꿔 칠합니다 (결정 12-20: B 잉크 선화).
  mapStyle: 'https://tiles.openfreemap.org/styles/positron',
  mapAttribution: 'OpenFreeMap © OpenMapTiles · Data © OpenStreetMap contributors',
  // Umami Cloud(korlytrip@gmail.com) 사이트 ID. 공개 값(페이지 소스에 보임)이라 여기에 둡니다.
  umamiWebsiteId: import.meta.env.PUBLIC_UMAMI_ID || '5a4c9ca1-b825-4fd9-b773-5f933c1a0019',
  umamiDomains: 'korlytrip.com,ohsujinsuoh.github.io', // 이 주소들에서만 측정 (로컬·미리보기 주소 제외)
};
