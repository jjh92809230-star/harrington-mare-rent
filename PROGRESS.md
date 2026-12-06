# PROGRESS — 해링턴마레 민간임대 독립 홈페이지

최종 갱신: 2026-12-06 (커밋 2ddec6d 이후)

## 주소
- 정식(대표) 도메인: https://harringtonmare-rent.kr/ — **DNS 미연결**(아래 잔여 작업 1·2)
- 현재 운영 중(Vercel Production): https://harrington-mare-rent-1f4s.vercel.app/ — main 푸시 시 자동 배포(약 50초)
- GitHub: https://github.com/jjh92809230-star/harrington-mare-rent
- 임시 미리보기(GitHub Pages, noindex, 구버전): https://jjh92809230-star.github.io/harrington-mare-rent/ → 도메인 정상화 후 종료

## 완료 (2026-12-06 최종 통합)
- 메뉴 삭제: 실거래가·보증금·대출 → 상단·모바일·메인 카드·하단·관련 링크·라우트·사이트맵·메타·JSON-LD에서 제거(두 주소 404). 실거래가 API 코드(fetch-molit, lib/market, data/) 삭제
- 메뉴: 사업개요 · 입지환경 · 평면안내 · 자격조건 · 계약·입주 · FAQ · 방문예약
- 메인 히어로 바로 아래 방문예약 양식(#home-visit): 고객명·연락처·방문 희망일·희망시간·개인정보 동의, '방문예약 신청하기' → 문자앱(01092809230). 전송 전 '아직 접수 전' 안내, '완료' 표시 없음. /reservation/ 페이지 유지
- 디자인: 세부 페이지 상단 574→353px(PC), H1 34~54px, section 기본 여백 제거, 메뉴 1180px 이하 접힘(잘림 없음), PC 상담바 64px 아이콘형, 모바일 입력 16px·높이 52px, 중복 CTA 블록 제거
- SEO: 메인 title "해링턴마레 민간임대 | 우암 해링턴마레 임대아파트 방문예약", 지정 description, 8개 페이지 개별 title/description, canonical·OG·sitemap·robots 기본 주소 https://harringtonmare-rent.kr, '부산 민간임대아파트' 키워드 반영
- 운영 noindex 없음, X-Robots-Tag 없음(Preview 배포만 noindex), HSTS 추가
- *.vercel.app → 대표 도메인 308 리다이렉트 코드(환경변수 CANONICAL_REDIRECT=1일 때만 동작)
- 한글 폰트 Pretendard 1.3.9 자체 호스팅(외부 CDN 미사용)
- 개인정보 처리방침 보완(수집 방법·항목·목적·보유·제3자 제공 없음·열람/삭제·쿠키 미사용·시행일)
- 보안: npm audit 0건, Next.js 15.5.29(15.x 최신), git 전체 이력에 비밀키·고객 개인정보 없음(공개 상담번호·테스트 번호만)
- 문서: docs/DOMAIN_SETUP.md(호스팅케이알 단계별), docs/NAVER_SEARCH_ADVISOR.md(서치어드바이저 단계별)

## 테스트 결과
- 로컬 production: 225/225 (tests/last-run.txt)
- **운영 Vercel(1f4s): 225/225** (tests/live-vercel-run.txt)
  - robots.txt 200 text/plain(Yeti·Googlebot·Bingbot·OAI-SearchBot 허용, Sitemap=대표 도메인)
  - sitemap.xml 200 application/xml, 8개 URL, 단일 호스트, 삭제 페이지 제외
  - 전 페이지 index,follow, canonical=https://harringtonmare-rent.kr/…, OG/Twitter, JSON-LD, H1 1개, alt·크기, JS 없이 본문
  - 모바일 390·PC 1024/1180/1280/1366/1440/1920 가로 스크롤 없음, 대표번호 잘림·메뉴 겹침 없음, CLS<0.1
  - 메인 양식: 동의 미체크 차단, iOS `sms:01092809230&body=`(고객명·희망일 포함), Android `smsto:`, '완료' 미표시, 입력 16px
  - tel:1555-2567, sms:01092809230, 톡톡 링크, 이미지·내부 링크 200, 404 정상, Pretendard 로드

## DNS 현황 (dns.google)
- NS: ns1~4.hosting.co.kr / @ A: 99.83.196.71, 75.2.85.42(호스팅케이알 기본값) / www CNAME → @ / MX·TXT·CAA 없음
- → 아직 Vercel을 가리키지 않음. SSL은 Vercel 연결 후 자동 발급

## 권한 상태
- Claude Vercel 커넥터: 이 프로젝트 조회·도메인 추가 불가(404 Project not found, 커넥터가 adflow-crm만 접근). 배포는 git push로 정상 동작

## 잔여 작업(사용자)
1. Vercel → harrington-mare-rent → Settings → Domains: harringtonmare-rent.kr 추가(+ www 리다이렉트)
2. (완료) 호스팅케이알 DNS: @ A 216.150.1.1(Vercel 화면 지정 IP), 포워딩·파킹 OFF / www CNAME은 Vercel 화면 값으로 추가 필요
3. 도메인 HTTPS 정상 후 Vercel 환경변수 CANONICAL_REDIRECT=1 → Redeploy
4. 네이버 서치어드바이저 등록 → NAVER_SITE_VERIFICATION 값 전달/설정 → 소유확인 → 사이트맵 제출 → 수집 요청
## 잔여 작업(Claude, 위 완료 후)
- 대표 도메인 대상 전체 테스트 재실행, HTTPS·www·vercel.app 리다이렉트 검증, GitHub Pages 종료
