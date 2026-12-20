# Korly 모바일 웹

기준 문서: 프로젝트 파일 `docs/project-brief.md`

## 코스 추가 방법
1. `src/content/courses/sample-seongsu.yaml`을 복사해 새 이름으로 저장 (파일 이름 = 주소, 예: `euljiro-food.yaml` → `/courses/euljiro-food/`)
2. 내용을 채우고 `status: draft`로 둡니다 (공개 안 됨)
3. 검증이 끝나면 `status: published`로 바꿔 main에 올리면 자동 배포

## 자동 검사 (어기면 배포 실패)
- 장소 3~4곳, 총 3~5시간, 이동은 전체의 20% 이내
- 장소마다 네이버지도 링크, 영업시간, 휴무, 예약, 해외카드, 영어메뉴, 지하철 출구, 한글 카드, 대안 1곳 필수
- 예약이 필요/권장이면 예약 링크 필수
- 원격 확인 날짜(checkedOn) 필수, 직접 방문했을 때만 testedInPerson: true

## 디자인 (A Seoul Editorial, 12-20 결정)
- 색: 종이 #F5EFE6, 잉크 #1C1814, 포인트 버밀리언 #B8432F, 회색 #6E645A
- 글꼴: 제목 Fraunces(세리프), 본문 Inter, 한글은 기기 기본 고딕. public/fonts에 자체 호스팅(SIL OFL)
- 규칙: 둥근 모서리 최소(2~4px), 그림자 없음, 구분은 선으로, 번호·시간은 세리프 이탤릭

## 측정 (Umami)
저장소 Settings → Variables에 `PUBLIC_UMAMI_ID`를 넣으면 켜집니다.
측정 이벤트: open-course, share-course, copy-link, naver-map, korean-card, reserve, planb-map, follow-instagram, follow-tiktok, contact-collab

## 로컬 실행
npm install && npm run dev
