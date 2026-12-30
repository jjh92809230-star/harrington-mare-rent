# PROGRESS — 해링턴마레 민간임대 독립 홈페이지

최종 갱신: 2026-12-30 — **정식 도메인 운영 시작**

## 주소
- 정식(대표) 도메인: **https://harringtonmare-rent.kr/** — HTTPS 정상(Let's Encrypt, 2026-12-06 발급, 2027-03-06 만료·Vercel 자동 갱신)
- Vercel 기본 주소(harrington-mare-rent-1f4s.vercel.app, harrington-mare-rent.vercel.app) → 대표 도메인 308 영구 이동(경로 유지)
- http://harringtonmare-rent.kr/… → https 308
- GitHub: https://github.com/jjh92809230-star/harrington-mare-rent (main 푸시 시 Vercel 자동 배포, 약 50초)
- GitHub Pages 임시 미리보기: **종료**(gh-pages를 빈 사이트로 교체 → 전 경로 404 확인). 브랜치 삭제는 프록시가 403으로 차단
- 기존 ChatGPT 사이트: 변경 없음(200 정상, 연결·리다이렉트 없음)

## SEO·GEO·AEO 보강 (2026-12-30)
- 백업: `backup/2026-12-30-before-seo` 브랜치(수정 전 e0527a0)
- 추가: 안내 글 2개(10년 장기 민간임대, 부산 소형아파트 임대), 각각 FAQPage 구조화 데이터·법령 출처 포함
- FAQ: 예전 양식(희망일·희망시간) 안내를 현재 양식(타입 선택)으로 정정, 임대기간·청약통장·분양전환 질문 3개 추가(미확인 사실은 미확인으로 표기)
- robots: AI 검색 로봇 명시 / sitemap 10개 URL, lastmod를 실제 수정일로 변경 / JSON-LD 운영자(Organization) 연결
- 변경하지 않음: 톡톡, 전화번호, 문자 양식, 디자인, 이미지, 개인정보 처리방침, 메인 title
- 출처 보강: 청약홈 2023.11.16 공고(시행 우암1구역주택재개발정비사업조합, 입주 예정 2026.12). 청약홈 공공지원민간임대 공고 목록에는 해링턴마레 없음(2026-12-30 조회)
- IndexNow: URL 10개 통보(응답 202 접수). 색인을 보장하지는 않음
- 테스트: 로컬·운영 도메인 모두 285/285. Lighthouse 모바일(같은 조건 로컬 비교) 수정 전 80 / 수정 후 81~83
- 사용자 작업: 서치어드바이저·Search Console에서 사이트맵 재제출, 새 안내 글 2개 수집 요청
- 기준선(배포 전): 네이버 통합검색 12개 키워드 노출 0, site: 검색 0건

## 네이버 소프트 404 대응 (2026-12-16, 커밋 8573d62)
- 서치어드바이저(12-14 진단): 색인 0, 색인제외 1(소프트 404), SEO 오류 0
- 원인: Next.js가 app/not-found.tsx 내용을 모든 정상 페이지 HTML(RSC 데이터)에 함께 넣음 → 8개 페이지 원본 HTML에
  "페이지를 찾을 수 없습니다", "없는 페이지입니다" 문구가 들어 있었음(화면에는 안 보이지만 로봇은 읽음)
- 수정: 404 문구를 클라이언트 컴포넌트(components/NotFoundBody.tsx)로 이동 → 정상 페이지 0건, 실제 404 페이지에서만 표시(HTTP 404 유지)
- 메인 개요에 확인된 사실만으로 구성한 소개 문단 추가(Yeti 기준 본문 3,039 → 3,304자)
- 점검 결과(이상 없음): Yeti·브라우저 응답 동일(200, 같은 HTML), 없는 주소·실거래가·보증금·대출 404,
  http·www·vercel.app → 대표 주소 308, robots·sitemap 정상, noindex·X-Robots-Tag 없음, middleware·rewrite 없음,
  모든 페이지 정적 생성(JS 없이 본문 노출), 기존 ChatGPT 사이트와 텍스트 중복 4.7~10.1%·동일 문장 0건
- 방화벽: Claude 커넥터 권한 없음(404) → 외부 Yeti UA 요청에서 챌린지·차단 없음만 확인
- 테스트: 정식 도메인 243/243(tests/live-domain-run.txt), Yeti 원본 HTML 검사 18개 추가
- 사용자 작업: 서치어드바이저 → 요청 → 웹 페이지 수집에 메인·8개 URL 재요청, 사이트맵 재제출 → 다음 진단 결과 확인

## 도메인 연결 (2026-12-06)
- 사용자 완료: Vercel Domains에 harringtonmare-rent.kr 추가, 호스팅케이알 `A @ 216.150.1.1 TTL 180`(Vercel 화면 지정 IP), 네임서버 유지, 파킹·포워딩 OFF
- DNS(Google·Cloudflare DoH): @ A 216.150.1.1 전파 완료 / NS ns1~4.hosting.co.kr / CAA·MX·TXT·AAAA 없음
- www.harringtonmare-rent.kr: 사용자 추가 완료(CNAME → Vercel), https www → 대표 주소 308 확인(2026-12-16)
- SSL: DNS 반영 직후 TLS 연결 끊김 → 약 06:30(KST 15:30)에 발급 완료. 발급 직후 일부 요청 실패(약 13%)가 있었으나 이후 20/20 정상
- vercel.app 308 리다이렉트: next.config.ts에서 Vercel Production 기본 활성(`CANONICAL_REDIRECT=0`이면 해제), Host *.vercel.app에만 적용

## 완료 (2026-12-06 최종 통합)
- 메뉴 삭제: 실거래가·보증금·대출 → 상단·모바일·메인 카드·하단·관련 링크·라우트·사이트맵·메타·JSON-LD에서 제거(두 주소 404). 실거래가 API 코드(fetch-molit, lib/market, data/) 삭제
- 메뉴: 사업개요 · 입지환경 · 평면안내 · 자격조건 · 계약·입주 · FAQ · 방문예약
- 메인 히어로 바로 아래 방문예약 양식(#home-visit): 고객명·연락처·방문 희망일·희망시간·개인정보 동의, '방문예약 신청하기' → 문자앱(01092809230). 전송 전 '아직 접수 전' 안내, '완료' 표시 없음. /reservation/ 페이지 유지
- 디자인: 세부 페이지 상단 574→353px(PC), H1 34~54px, section 기본 여백 제거, 메뉴 1180px 이하 접힘(잘림 없음), PC 상담바 64px 아이콘형, 모바일 입력 16px·높이 52px, 중복 CTA 블록 제거
- SEO: 메인 title "해링턴마레 민간임대 | 우암 해링턴마레 임대아파트 방문예약", 지정 description, 8개 페이지 개별 title/description, canonical·OG·sitemap·robots 기본 주소 https://harringtonmare-rent.kr, '부산 민간임대아파트' 키워드 반영
- 운영 noindex 없음, X-Robots-Tag 없음(Preview 배포만 noindex), HSTS 추가
- *.vercel.app → 대표 도메인 308 리다이렉트(Production 기본 활성)
- 한글 폰트 Pretendard 1.3.9 자체 호스팅(외부 CDN 미사용)
- 개인정보 처리방침 보완(수집 방법·항목·목적·보유·제3자 제공 없음·열람/삭제·쿠키 미사용·시행일)
- 보안: npm audit 0건, Next.js 15.5.29(15.x 최신), git 전체 이력에 비밀키·고객 개인정보 없음(공개 상담번호·테스트 번호만)
- 문서: docs/DOMAIN_SETUP.md(호스팅케이알 단계별), docs/NAVER_SEARCH_ADVISOR.md(서치어드바이저 단계별)

## 테스트 결과
- **정식 도메인 https://harringtonmare-rent.kr: 225/225** (tests/live-domain-run.txt, EXPECT_INDEX=1, EXPECT_CANONICAL=대표 도메인)
- robots.txt: *, Yeti, Googlebot, Bingbot, OAI-SearchBot Allow / /admin/·/api/ 차단 / Sitemap: https://harringtonmare-rent.kr/sitemap.xml
- sitemap.xml: 8개 URL 모두 대표 도메인
- 8개 페이지 canonical=자기 주소, meta robots index,follow, noindex 0건, X-Robots-Tag 없음
- 메인 title·description 지정값 일치, JSON-LD: WebSite·WebPage·ApartmentComplex·FAQPage(메인)·BreadcrumbList(세부)
- 이전: 로컬 225/225, Vercel 기본 주소 225/225

## 잔여 작업(사용자)
1. www 추가: https://vercel.com/bunyang-ai/harrington-mare-rent/settings/domains → Add Domain `www.harringtonmare-rent.kr` → Redirect to `harringtonmare-rent.kr`(308)
   → 호스팅케이알 DNS: `www  CNAME  (Vercel 화면 CNAME 값, 없으면 cname.vercel-dns.com.)  TTL 180`
2. 네이버 서치어드바이저(docs/NAVER_SEARCH_ADVISOR.md): 사이트 등록 → HTML 태그 content 값을 Claude에게 전달 → 소유확인 → 사이트맵 제출 → 8개 URL 수집 요청
## 잔여 작업(Claude)
- www DNS 추가 후 www → 대표 주소 308·SSL 확인
- 네이버 content 값 받으면 코드 반영·배포·메타 태그 노출 확인
