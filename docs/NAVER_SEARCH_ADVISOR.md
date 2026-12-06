# 네이버 서치어드바이저 등록 (사용자 네이버 로그인 필요)

전제 충족(2026-12-06): https://harringtonmare-rent.kr/ HTTPS 정상, robots·sitemap·canonical 검증 완료.

## 1. 사이트 등록·소유확인
1. https://searchadvisor.naver.com/ → 우측 상단 **웹마스터 도구** → 로그인
2. **사이트 관리 → 사이트 등록** 입력칸에 `https://harringtonmare-rent.kr` → [+] 버튼
3. 소유확인 방법: **HTML 태그** 선택 → `<meta name="naver-site-verification" content="XXXXXXXX" />`의 **content 값(XXXXXXXX)만** 복사
4. Vercel → harrington-mare-rent → Settings → Environment Variables → `NAVER_SITE_VERIFICATION` = `XXXXXXXX` (Production) → Save → Deployments에서 **Redeploy**
   - 또는 이 값을 Claude에게 전달 → 코드 기본값으로 넣어 푸시(자동 배포)
5. 배포 완료 후 서치어드바이저 화면의 **[소유확인]** 클릭

## 2. 검증 → robots.txt
- **검증 → robots.txt → [수집요청]** 또는 주소 `https://harringtonmare-rent.kr/robots.txt` 확인: `User-Agent: Yeti / Allow: /`

## 3. 요청 → 사이트맵 제출
- 입력: `https://harringtonmare-rent.kr/sitemap.xml` → [확인]

## 4. 요청 → 웹 페이지 수집 (하루 제출 한도 내 우선순위 순)
1. https://harringtonmare-rent.kr/
2. https://harringtonmare-rent.kr/reservation/
3. https://harringtonmare-rent.kr/overview/
4. https://harringtonmare-rent.kr/location/
5. https://harringtonmare-rent.kr/floor-plan/
6. https://harringtonmare-rent.kr/qualification/
7. https://harringtonmare-rent.kr/contract-process/
8. https://harringtonmare-rent.kr/faq/

## 5. 진단
- **리포트 → 사이트 최적화(진단)** 결과에서 title/description 누락, 중복, robots 차단, 404 항목 확인 → Claude에게 전달하면 수정
- 참고: "수집 요청 완료" ≠ "검색 노출". 실제 노출은 네이버 크롤링·색인 일정에 따라 수일~수주 소요.

## 자체 사전 진단(완료, tests/run.mjs)
- 8개 페이지 고유 title·description, 대표 도메인 canonical, OG/Twitter, H1 1개, 이미지 alt·크기, JSON-LD(WebSite·WebPage·ApartmentComplex·BreadcrumbList·FAQPage)
- noindex·X-Robots-Tag 없음(운영), JS 없이 본문 노출, 삭제 페이지(실거래가·보증금·대출) 404·사이트맵 제외
