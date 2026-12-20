// 화면 고정 문구. 공개 사이트는 en, 수진 님 검토용 미리보기는 ko.
// 새 언어(예: ja)는 LANGS와 아래 사전에 추가하면 됩니다.
export const LANGS = ['en', 'ko'] as const;
export type Lang = (typeof LANGS)[number];
export const PUBLIC_LANG: Lang = 'en';

const en = {
  tagline: 'Seoul, locally.',
  about: 'About',
  aboutTitle: 'About Korly',
  aboutSections: [
    { h: 'Who picks the routes', p: 'A local woman in her 20s–30s who lives in Seoul. Routes come from where Korean women her age actually go on weekends: Korean blogs, Instagram and YouTube, plus her own walks.' },
    { h: 'How we check', p: 'Before a route goes up we check opening hours, days off, booking, foreign cards and English menus. Anything we could not confirm says so on the stop. Each route shows the date it was last checked, and we only say "walked in person" when we really did.' },
    { h: 'Sponsored places', p: 'If a place ever pays us or gives us something, the route will say so clearly.' },
    { h: 'Photos', p: 'Photos are our own unless the caption says they are used with permission.' },
    { h: 'Privacy', p: 'No sign-up and no cookies. Route maps load map images from OpenStreetMap, which sees your IP address like any website you open. Map data © OpenStreetMap contributors.' },
  ],
  contact: 'Contact',
  lastChecked: 'Info last checked', walkedOn: 'walked in person',
  follow: 'Follow',
  workWithUs: 'Work with us',
  heroEyebrow: 'Half-day routes in Seoul',
  heroTitle: 'Seoul like a local girl, in half a day.',
  heroBody: '3–5 hour routes in one neighbourhood. Where Seoul women in their 20s and 30s actually go on weekends, with times, what to order and Korean cards to show.',
  filterAll: 'All',
  filterLabel: 'Filter by what you want to do',
  empty: 'New routes coming soon.',
  from: 'from',
  sampleBanner: 'SAMPLE ROUTE: placeholder places to preview the layout. Not a real recommendation.',
  draftBanner: 'DRAFT: not public yet.',
  time: 'Time', start: 'Start', budget: 'Budget', walking: 'Walking', walkingTotal: 'min total',
  startAt: 'Start at', bestDays: 'Best days',
  share: 'Share this route', copy: 'Copy link', copied: 'Copied ✓',
  timeline: 'Timeline', min: 'min', minWalk: 'min walk', scenicWalk: 'Scenic walk', walkLeg: 'Walk', routeMapLabel: 'Route map of this course', onTheWay: 'On the way to the next stop', photoTaken: 'taken', done: 'Done. Back to your trip.',
  order: 'Order:', booking: 'Booking', foreignCard: 'Foreign card', englishMenu: 'English menu', hours: 'Hours', closed: 'Closed',
  mapPhotos: 'Map & photos (Naver)', koreanCard: 'Korean card', close: 'Close', listen: '▶ Play in Korean', tipLabel: { try: 'Try:', 'seoul-girls': "Seoul girls' move:", 'i-did': 'I did:' }, forPeople: (n: number) => (n > 1 ? `for ${n}` : ''), noKoreanVoice: 'Your phone has no Korean voice. Just show this screen.',
  planB: 'Closed or full? Plan B', planBMap: 'Plan B on Naver Map',
  beforeYouGo: 'Before you go',
  tipNaver: 'Download Naver Map (English mode available). Google Maps walking directions are limited in Korea.',
  tipCard: 'Tap "Korean card" and show your screen to staff or a taxi driver, or press play to have your phone say it in Korean.',
  photoOwn: 'Photo: Korly', photoBy: 'Photo:', withPermission: '(used with permission)',
  reservation: { 'not-needed': 'Not needed', recommended: 'Recommended', required: 'Required' },
  foreignCardValue: { yes: 'Accepted', no: 'Not accepted', 'cash-only': 'Cash only', unknown: 'Not checked yet, bring some cash' },
  englishMenuValue: { yes: 'Yes', partial: 'Partly', no: 'No', 'n/a': '—', unknown: 'Not checked yet' },
};

const ko: typeof en = {
  tagline: '서울, 로컬처럼.',
  about: '소개',
  aboutTitle: 'Korly 소개',
  aboutSections: [
    { h: '누가 고르나요', p: '서울에 사는 2030 여성이 고릅니다. 또래 한국 여성들이 주말에 실제로 가는 곳을 한국어 블로그·인스타·유튜브에서 찾고, 직접 걸어 본 길도 더합니다.' },
    { h: '어떻게 확인하나요', p: '코스를 올리기 전에 영업시간, 휴무, 예약, 해외카드, 영어메뉴를 확인합니다. 확인 못 한 것은 장소에 그대로 표시합니다. 코스마다 마지막 확인 날짜를 적고, 실제로 가 본 경우에만 "직접 걸어 봄"이라고 씁니다.' },
    { h: '협찬', p: '돈이나 물건을 받은 장소는 코스에 분명히 표시합니다.' },
    { h: '사진', p: '사진은 직접 찍은 것이고, 남의 사진은 허락받았다고 사진 아래에 적습니다.' },
    { h: '개인정보', p: '가입도 쿠키도 없습니다. 코스 지도는 OpenStreetMap에서 지도 이미지를 불러오며, 여느 웹사이트처럼 OpenStreetMap이 접속 IP를 보게 됩니다. 지도 데이터 © OpenStreetMap 기여자.' },
  ],
  contact: '문의',
  lastChecked: '정보 마지막 확인', walkedOn: '직접 걸어 봄',
  follow: '팔로우',
  workWithUs: '협업 문의',
  heroEyebrow: '서울 반나절 코스',
  heroTitle: '서울 여자처럼, 반나절 동안.',
  heroBody: '한 동네 안에서 3~5시간. 서울 2030 여성이 주말에 실제로 가는 곳을 시간표, 주문할 메뉴, 보여줄 한글 카드와 함께.',
  filterAll: '전체',
  filterLabel: '하고 싶은 것으로 거르기',
  empty: '새 코스를 준비 중입니다.',
  from: '시작',
  sampleBanner: '예시 코스: 화면 확인용 가짜 장소입니다. 실제 추천이 아닙니다.',
  draftBanner: '초안: 아직 공개 안 된 코스예요. 검토 후 공개합니다.',
  time: '소요', start: '시간', budget: '예산', walking: '걷기', walkingTotal: '분',
  startAt: '시작 위치', bestDays: '추천 요일',
  share: '코스 공유', copy: '링크 복사', copied: '복사됨 ✓',
  timeline: '시간표', min: '분', minWalk: '분 걷기', scenicWalk: '구경하며 걷기', walkLeg: '걷기', routeMapLabel: '이 코스 동선 지도', onTheWay: '다음 장소 가는 길', photoTaken: '촬영', done: '끝. 다음 일정으로.',
  order: '주문:', booking: '예약', foreignCard: '해외카드', englishMenu: '영어메뉴', hours: '영업시간', closed: '휴무',
  mapPhotos: '지도·사진 (네이버)', koreanCard: '한글 카드', close: '닫기', listen: '▶ 한국어로 듣기', tipLabel: { try: '추천:', 'seoul-girls': '서울 여자들은:', 'i-did': '직접 해 봄:' }, forPeople: (n: number) => (n > 1 ? `${n}인 기준` : ''), noKoreanVoice: '이 폰에는 한국어 음성이 없어요. 화면을 보여 주세요.',
  planB: '닫았거나 꽉 찼다면? 대안', planBMap: '대안 네이버지도',
  beforeYouGo: '가기 전에',
  tipNaver: '네이버지도 앱을 받으세요(영어 모드 있음). 구글맵은 한국에서 도보 길안내가 제한적입니다.',
  tipCard: '"한글 카드"를 눌러 직원이나 택시 기사에게 화면을 보여주거나, 재생을 눌러 폰이 한국어로 읽게 하세요.',
  photoOwn: '사진: Korly', photoBy: '사진:', withPermission: '(허락받아 사용)',
  reservation: { 'not-needed': '필요 없음', recommended: '권장', required: '필수' },
  foreignCardValue: { yes: '가능', no: '불가', 'cash-only': '현금만', unknown: '아직 확인 전, 현금 조금 준비' },
  englishMenuValue: { yes: '있음', partial: '일부', no: '없음', 'n/a': '—', unknown: '아직 확인 전' },
};

export const UI: Record<Lang, typeof en> = { en, ko };

// 언어별 주소 앞부분: en은 '/', ko는 '/ko/'
export const langPrefix = (lang: Lang) => (lang === PUBLIC_LANG ? '' : `${lang}/`);
