# Korly 모바일 웹

코드 작업 규칙은 [CLAUDE.md](CLAUDE.md)를 따릅니다.

기준 문서: 프로젝트 파일 `docs/project-brief.md`

## 코스 추가 방법
1. 장소: 새 장소는 `src/content/places/`에 파일 1개로 추가 (예: `patisserie-decide.yaml` 복사). 이미 있는 장소는 그대로 씀
2. 코스: `src/content/courses/seochon-bukchon.yaml`을 복사해 새 이름으로 저장 (파일 이름 = 주소). `stops`에 `place: 장소파일이름`과 머무는 시간·할 것을 적음
3. `status: draft`로 두면 공개 영어 사이트엔 안 보이고, 한국어 미리보기(`/korly/ko/`)에만 "초안"으로 보입니다. 문장은 모두 `ko`·`en` 짝
4. 검증이 끝나면 `status: published`로 바꿔 main에 올리면 자동 배포

## 사진 넣기 (직접 찍은 사진)
1. 장소 사진은 장소 파일 옆 같은 이름 폴더(`src/content/places/<장소>/`), 표지·가는 길 사진은 코스 파일 옆 같은 이름 폴더에 JPG를 넣습니다
2. 코스 파일에 적습니다
   - 대표 사진: `cover: { src: ./seochon/cover.jpg, alt: "설명" }` (첫 화면 카드, 공유 미리보기에 사용)
   - 장소 사진: 장소마다 `photos:` 최대 3장, 각각 `src`, `alt`
   - 직접 찍은 사진은 `source: own`(기본값). 남의 사진은 `source: permitted` + `credit` + `permissionNote` 필수
3. `npm run photos` 실행: 방향 보정, 긴 변 2400px로 축소, **위치정보(GPS) 등 메타데이터 제거**
   - 저장소가 공개라서 필수입니다. 안 하면 빌드가 실패합니다(`photos:check`)
   - 빌드 전후로 `check-public`이 개인정보·비밀값·외부 주소도 검사합니다 (CLAUDE.md "공개 운영 정책")
   - 아이폰 HEIC는 지원하지 않으니 JPG로 내보내 주세요
4. 웹에는 자동으로 휴대폰 크기별 WebP로 변환돼 올라갑니다

## 자동 검사 (어기면 배포 실패)
- 장소 3~4곳, 총 3~5시간, 이동은 전체의 20% 이내
- 장소마다 네이버지도 링크, 영업시간, 휴무, 예약, 해외카드, 영어메뉴, 지하철 출구, 한글 카드, 대안 1곳 필수
- 예약이 필요/권장이면 예약 링크 필수
- 원격 확인 날짜(checkedOn) 필수, 직접 방문했을 때만 testedInPerson: true + visitedOn(방문 날짜)
- 사진의 위치정보가 남아 있으면 실패

## 디자인 (A Seoul Editorial, 12-20 결정)
- 색: 종이 #F5EFE6, 잉크 #1C1814, 포인트 버밀리언 #B8432F, 회색 #6E645A
- 글꼴: 제목 Fraunces(세리프), 본문 Inter, 한글은 기기 기본 고딕. public/fonts에 자체 호스팅(SIL OFL)
- 규칙: 둥근 모서리 최소(2~4px), 그림자 없음, 구분은 선으로, 번호·시간은 세리프 이탤릭

## 측정 (Umami)
저장소 Settings → Variables에 `PUBLIC_UMAMI_ID`를 넣으면 켜집니다.
측정 이벤트: open-course, share-course, copy-link, naver-map, next-map, korean-card, reserve, planb-map, follow-instagram, follow-tiktok, contact-collab

## 로컬 실행
npm install && npm run dev
