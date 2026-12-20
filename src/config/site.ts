// 사이트 전체 설정: 브랜드·계정·주소는 이 파일에만 둡니다.
export const SITE = {
  name: 'Korly', // 결정 12-20: Korly (콜리), "Korea locally"
  instagram: '', // e.g. 'https://instagram.com/xxxx' — 계정 생기면 입력
  tiktok: '',
  contactEmail: '', // 협업 문의용 — 정해지면 입력
  themeColor: '#FAF7F0', // 브라우저 상단 색. styles/tokens.css 의 --paper 와 같게 유지
  umamiWebsiteId: import.meta.env.PUBLIC_UMAMI_ID || '', // 비어 있으면 측정 스크립트를 넣지 않음
};
