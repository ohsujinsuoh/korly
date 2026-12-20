// 사이트 전체 설정: 브랜드·계정·주소는 이 파일에만 둡니다.
export const SITE = {
  name: 'Korly', // 결정 12-20: Korly (콜리), "Korea locally"
  instagram: 'https://www.instagram.com/korly.trip/', // @korly.trip (2026-12-20 생성)
  tiktok: '',
  contactEmail: 'korlytrip@gmail.com', // 협업 문의용 (2026-12-20 수진 님 생성)
  themeColor: '#FAF7F0', // 브라우저 상단 색. styles/tokens.css 의 --paper 와 같게 유지
  // 코스 지도 바탕: OpenStreetMap 기본 타일(무료, 출처 표기 필수, 사용 정책 https://operations.osmfoundation.org/policies/tiles/)
  mapTiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  mapAttribution: '© OpenStreetMap contributors',
  umamiWebsiteId: import.meta.env.PUBLIC_UMAMI_ID || '', // 비어 있으면 측정 스크립트를 넣지 않음
};
