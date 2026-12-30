# CLAUDE.md — 해링턴마레 민간임대 독립 홈페이지

이 저장소는 **해링턴마레 민간임대 독립 홈페이지**(Next.js + TypeScript, Vercel 독립 프로젝트)다.
HOMERUN, QUANT AI, ADFLOW 등 다른 프로젝트와 코드·배포·도메인을 공유하지 않는다.

## 1. 기존 홈페이지 보호 (최우선, 예외 없음)
기존 사이트: https://uam-harrington-mare-rent.jjh92809230.chatgpt.site/
- 기존 홈페이지 수정 및 삭제 절대 금지
- 기존 홈페이지 주소 변경 금지
- 기존 홈페이지 리다이렉트 금지
- 기존 검색 노출에 영향을 줄 수 있는 변경 금지
- 기존 사이트의 디자인·이미지·콘텐츠·상담 기능은 **참고·재사용만** 한다(원본 파일은 읽기 전용).
- 신규 사이트는 기존 사이트와 문장을 그대로 복제하지 않는다(중복 콘텐츠 방지). canonical은 항상 신규 도메인 자신을 가리킨다.

## 2. 콘텐츠 원칙
- **확인되지 않은 정보, 허위 시세, 임대조건, 대출조건은 절대 임의로 생성하지 않는다.**
- 모든 사실에는 출처를 붙인다(`lib/site.ts`의 `SOURCES`, 화면의 `<Src>`).
- 임대보증금·월 임대료·대출 금리·한도·자격 소득비율은 공식 자료로 확인되기 전까지 게시하지 않는다.
- 실거래가·보증금·대출 페이지는 사용자 지시로 삭제했다(2026-12-06). 다시 만들지 않는다. 실거래가 API 연동도 중단.
- 키워드 과다 반복 금지. 대상 키워드: 해링턴마레 민간임대, 해링턴마레 임대, 우암 해링턴마레 민간임대, 우암 해링턴마레, 해링턴마레, 부산 민간임대아파트.
- 이미지(조감도·투시도)는 '참고용 CG'임을 alt/캡션에 표시한다.

## 3. 연락처 (기존 사이트에서 확인한 값, 임의 변경 금지)
- 대표번호: 1555-2567 (`tel:1555-2567`)
- 문자: 01092809230 (iOS `sms:번호&body=`, Android `smsto:번호?body=`, 기타 `sms:번호?body=`)
- 네이버 톡톡: https://talk.naver.com/profile/w0ftuge
- 로고: 기존 사이트와 같은 텍스트 로고(HARRINGTON MARE). 이미지 로고 없음.

## 3-1. 디자인 원칙 (2026-12 리디자인)
- 컬러: 딥네이비(--navy #0a1628) + 골드(--gold #c8a96a, --gold-light #e3cd9a). 헤더·조감도 섹션·마무리 섹션은 네이비.
- 영문 소제목(eyebrow)은 모두 `HARRINGTON MARE`로 통일(`components/ui.tsx`의 EYEBROW).
- 메인 H1: "해링턴마레 / 민간임대" 두 줄, 서브 "부산 북항의 새로운 프리미엄", 보조 "2,205세대 대단지 · 임대주택 222세대".
- 세부 페이지 H1: 짧은 제목(예: 사업개요) + 작은 키커 "해링턴마레"(H1 안에 키워드 유지). 분석 보고서식 문구 금지.
- SEO Title(검색 결과용, 키워드 포함)과 화면 H1(짧고 직관적)은 분리 관리: title은 각 page.tsx의 `title`, H1은 `heading`.
- 관심고객 등록(.btn-primary 골드)·방문예약(.btn-gold-outline/.btn-navy) 버튼을 가장 눈에 띄게.
- 상담 바: 모바일은 하단 3분할 고정, PC는 우측 하단 64px 아이콘형 세로 플로팅(본문·첫 화면 버튼을 가리지 않음).
- 세부 페이지 상단 이미지는 낮게(PC 약 350px), H1 34~54px. 메인만 큰 비주얼.
- 방문예약 양식: 고객명·연락처·민간임대 타입(39/49)·개인정보 동의(2026-12 사용자 변경), 버튼 '방문예약 신청하기'. 문자 전송 전에는 절대 '완료'로 표시하지 않는다(‘아직 접수 전’ 안내).
- 과장 광고 문구·확인되지 않은 임대조건 추가 금지.

## 4. 구조
- 정식 주소: **https://harringtonmare-rent.kr/** (Vercel 기본 주소 https://harrington-mare-rent-1f4s.vercel.app/)
- 메뉴(고정): 사업개요 `/overview/` · 입지환경 `/location/` · 평면안내 `/floor-plan/` · 자격조건 `/qualification/` · 계약·입주 `/contract-process/` · FAQ `/faq/` · 방문예약 `/reservation/`
- `app/` 페이지(모두 정적 생성, JS 없이 본문 노출): 위 7개 + `/`(메인, 히어로 바로 아래 방문예약 양식 #home-visit) + `/privacy/`(noindex) + 404(`not-found.tsx`)
- 일반 검색어 안내 글(2026-12-30): `/guide/private-rental-10-year/`, `/guide/busan-small-apartment/`. 상단 메뉴에는 넣지 않고 `GUIDES`(lib/site.ts)로 하단·관련 링크에 연결. 해링턴마레를 '10년 임대'라고 단정하지 않는다(공식 자료 미확인).
- `app/robots.ts`, `app/sitemap.ts` → 실제 `/robots.txt`(text/plain), `/sitemap.xml`(application/xml)
- `components/ui.tsx` 공통 UI, `components/PageShell.tsx` 페이지 틀, `components/LeadForm.tsx` 관심고객 등록·방문예약, `components/NotFoundBody.tsx` 404 문구(클라이언트 컴포넌트는 이 둘뿐)
- `lib/site.ts` 상수·출처·이미지, `lib/seo.ts` 메타데이터·JSON-LD(WebSite, WebPage, ApartmentComplex, BreadcrumbList, FAQPage), `lib/faq.ts` FAQ(10개 이상 유지)
- `scripts/convert-images.mjs` 원본(`assets-src/`) → WebP(`public/images/`)
- `public/fonts/pretendard/` 한글 웹폰트 Pretendard 1.3.9(OFL) 자체 호스팅(동적 서브셋)
- `tests/run.mjs` 통합 테스트(Playwright)

## 5. SEO 규칙
- IndexNow 키 파일: `public/471b335a27d474b3dd2a573759a89b76.txt`(공개 값). 페이지를 추가·수정하면 api.indexnow.org로 URL을 통보한다.
- 페이지마다 고유 title·description·canonical·OG·Twitter Card, H1 1개(‘해링턴마레’ 포함), H2/H3 계층.
- robots: `*`, Yeti, Googlebot, Bingbot, OAI-SearchBot 및 AI 검색 로봇(ChatGPT-User, PerplexityBot, Claude-SearchBot 등) 허용 / `/admin/`, `/api/` 차단.
- **app/not-found.tsx(서버 컴포넌트)에 '찾을 수 없음' 등 오류 문구를 직접 쓰지 않는다.** Next.js가 모든 페이지 HTML에 포함시켜 네이버가 소프트 404로 판단함. 문구는 components/NotFoundBody.tsx(클라이언트)에 둔다.
- 사이트맵 lastmod·JSON-LD dateModified는 `PAGE_UPDATED`(lib/site.ts) 값이다. 페이지 내용을 고치면 해당 날짜를 직접 갱신한다.
- 개인정보는 서버에 저장하지 않는다(문자앱 전송 방식). 관리자 페이지를 만들면 반드시 noindex + robots 차단.

## 6. 환경변수 (Vercel Project Settings)
- `NEXT_PUBLIC_SITE_URL` 대표 도메인(https, www/non-www 중 하나로 통일) — 바꾸면 재배포
- `NAVER_SITE_VERIFICATION` 서치어드바이저 HTML 태그 content 값
- `GOOGLE_SITE_VERIFICATION` (선택)
- `CANONICAL_REDIRECT` → *.vercel.app 요청을 대표 도메인으로 308 이동. Vercel Production에서는 기본 켜짐(코드), `0`이면 끔
- Preview 배포(VERCEL_ENV=preview)는 X-Robots-Tag noindex 자동 적용

## 7. 배포
- 정식 배포 대상: Vercel 독립 프로젝트 `harrington-mare-rent`(팀 bunyang-ai, 사용자가 생성), GitHub `main` 푸시 시 자동 배포. 다른 Vercel 프로젝트(ADFLOW·BUNYANG AI·QUANT AI 등)는 절대 변경하지 않는다.
- Claude의 Vercel 커넥터는 이 프로젝트에 접근 권한이 없음(adflow-crm만 보임) → 배포는 git push로, 검증은 HTTP로 수행. 도메인 추가·환경변수는 사용자 작업.
- 임시 미리보기: GitHub Pages(`gh-pages` 브랜치, https://jjh92809230-star.github.io/harrington-mare-rent/), 반드시 noindex. 2026-12-06 종료(gh-pages를 빈 사이트로 교체, 전 경로 404).
  빌드: `PREVIEW_EXPORT=1 PREVIEW_NOINDEX=1 PREVIEW_BASE_PATH=/harrington-mare-rent NEXT_PUBLIC_SITE_URL=https://jjh92809230-star.github.io/harrington-mare-rent npx next build` → `out/`(+`.nojekyll`)을 gh-pages에 푸시
- 도메인: docs/DOMAIN_SETUP.md, 네이버: docs/NAVER_SEARCH_ADVISOR.md
- DNS(호스팅케이알, 네임서버 ns1~4.hosting.co.kr 유지): `A @ 216.150.1.1`(사용자가 Vercel 화면에서 확인한 지정 IP). **76.76.21.21은 사용하지 않는다.** www는 Vercel 화면의 CNAME 값으로 추가 후 대표 주소로 308.

## 8. 작업 규칙
- 사용자 승인 없이 도메인 결제는 진행하지 않는다.
- 변경 후 `npm run build` → `npx next start -p 3100` → `NODE_USE_ENV_PROXY=1 BASE=http://localhost:3100 EXPECT_INDEX=1 EXPECT_CANONICAL=https://harringtonmare-rent.kr npm test` 통과 확인. 운영 확인은 BASE를 운영 주소로.
- PROGRESS.md에 완료·미완료·테스트 결과·다음 작업을 갱신한다.
- 성능: 첫 화면 이미지 `fetchpriority=high`, 모든 img에 width/height(CLS 방지), WebP, 클라이언트 JS 최소화.
