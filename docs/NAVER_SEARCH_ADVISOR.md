# 네이버 서치어드바이저 등록 준비

정식 도메인(harringtonmare-rent.kr) 또는 Vercel 운영 주소가 열린 뒤 진행한다.
임시 미리보기(GitHub Pages)는 noindex이므로 등록하지 않는다.

## 1. 사이트 등록·소유확인 (사용자 네이버 로그인 필요)
1. https://searchadvisor.naver.com → 웹마스터 도구 → 사이트 등록에 `https://harringtonmare-rent.kr` 입력
2. 소유확인 방법: **HTML 태그** 선택 → `<meta name="naver-site-verification" content="XXXX">`의 content 값 복사
3. Vercel 환경변수 `NAVER_SITE_VERIFICATION=XXXX` 설정 → Redeploy
   (코드 수정 불필요: app/layout.tsx가 모든 페이지 <head>에 태그를 넣음)
4. `curl -s https://harringtonmare-rent.kr/ | grep naver-site-verification` 로 확인 후 서치어드바이저에서 [소유확인]

## 2. 사이트맵·robots
- 요청 → 사이트맵 제출: `https://harringtonmare-rent.kr/sitemap.xml`
- 검증 → robots.txt: Yeti 허용 확인(`/robots.txt`에 `User-Agent: Yeti / Allow: /`)

## 3. 웹페이지 수집 요청 (요청 → 웹 페이지 수집)
우선순위 순서로 입력:
1. https://harringtonmare-rent.kr/
2. https://harringtonmare-rent.kr/overview/
3. https://harringtonmare-rent.kr/location/
4. https://harringtonmare-rent.kr/floor-plan/
5. https://harringtonmare-rent.kr/qualification/
6. https://harringtonmare-rent.kr/deposit-loan/
7. https://harringtonmare-rent.kr/contract-process/
8. https://harringtonmare-rent.kr/faq/
9. https://harringtonmare-rent.kr/reservation/

(/market-price/는 실거래가 데이터 연동 전 noindex이므로 제외)

## 4. 진단 항목(배포 전 자체 점검 완료, tests/run.mjs)
- title·description 고유, canonical 자기 참조, og:title/description/image/url, twitter:card
- H1 1개(‘해링턴마레’ 포함), 이미지 alt 100%, width/height 지정
- JSON-LD: WebSite, WebPage, ApartmentComplex, BreadcrumbList, FAQPage(홈·FAQ)
- JS 없이 본문 렌더링(정적 HTML), 모바일 가로 넘침 없음, 404 상태코드
