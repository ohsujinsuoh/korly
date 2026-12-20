// 사이트 전체 설정. 이름·계정은 아직 잠정이라 확정되면 여기만 바꾸면 됩니다.
export const SITE = {
  name: 'Korly', // 결정 12-20: Korly (콜리), "Korea locally"
  tagline: 'Half-day Seoul routes picked by a Seoul local in her 20s–30s, from Korean blogs, Instagram and YouTube.',
  instagram: '', // e.g. 'https://instagram.com/xxxx' — 계정 생기면 입력
  tiktok: '',
  contactEmail: '', // 협업 문의용 — 정해지면 입력
  umamiWebsiteId: import.meta.env.PUBLIC_UMAMI_ID || '', // 비어 있으면 측정 스크립트를 넣지 않음
};
