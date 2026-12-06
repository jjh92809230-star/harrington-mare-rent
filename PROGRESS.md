# PROGRESS — 해링턴마레 민간임대 독립 홈페이지

최종 갱신: 2026-12-06

## 현재 접속 주소
- **임시 공개 미리보기(외부 접속 가능, noindex)**: https://jjh92809230-star.github.io/harrington-mare-rent/
- GitHub: https://github.com/jjh92809230-star/harrington-mare-rent (main = 소스, gh-pages = 미리보기 정적 빌드)
- Vercel 정식 배포: **미완료 — 권한 오류(아래)**

## 완료
- (2026-12-06 리디자인) 메인 타이틀 "해링턴마레 민간임대" 대형·두 줄, 서브 "부산 북항의 새로운 프리미엄", 보조 "2,205세대 대단지 · 임대주택 222세대"
  - 세부 페이지 H1 짧게(사업개요·입지환경·평면·면적·실거래가·자격조건·보증금·대출·계약·입주·자주 묻는 질문·방문예약·관심고객 등록)
  - 영문 소제목 HARRINGTON MARE 통일, 딥네이비·골드, 네이비 헤더, 조감도 대형 섹션·오버레이 완화, 등록·예약 버튼 강조
  - SEO Title(키워드형)과 H1(짧은 화면용) 분리, 보고서식 문구 정리, PC 상담바 우측 세로형으로 변경
- 소스 GitHub 푸시(main)
- Next.js 15.5.29 + TypeScript, 13개 경로 정적 생성. 페이지: 홈, 사업개요·특장점, 입지환경(교통/생활/교육/북항), 평면·면적, 실거래가(보류·noindex), 자격조건, 보증금·대출, 계약·입주, FAQ 13개, 방문예약·관심고객 등록, 개인정보 처리방침, 404
- 기존 사이트 디자인·텍스트 로고·조감도/투시도(WebP) 재사용, 하단 고정 전화·문자·톡톡, 개인정보 동의 필수 양식(서버 저장 없음)
- SEO 메타·JSON-LD·robots.txt·sitemap.xml, 네이버 인증 태그 환경변수 지원
- 미리보기 정적 내보내기 모드(PREVIEW_EXPORT/BASE_PATH/NOINDEX) 추가 — Vercel 빌드에는 영향 없음
- 도메인·네이버 등록 준비 문서: docs/DOMAIN_SETUP.md, docs/NAVER_SEARCH_ADVISOR.md
- 기존 ChatGPT 해링턴마레 사이트·다른 운영 프로젝트(adflow-crm 등): 변경 없음

## 테스트 결과
- 공개 미리보기 URL 대상: **197/197 통과** (tests/live-preview-run.txt)
  - robots.txt 200 text/plain, sitemap.xml 200 application/xml, 없는 페이지 404
  - 전 페이지 JS 없이 H1·본문 노출, title/description/canonical/OG/Twitter, JSON-LD(WebSite·WebPage·Breadcrumb·FAQPage), alt·이미지 크기
  - 모바일 390px·PC 1440px 가로 넘침 없음, CLS < 0.1, 하단 고정 바
  - tel:1555-2567, sms:01092809230, 톡톡 링크 / 양식: 동의 미체크 차단, iOS `&body=`, Android `smsto:`, 방문 희망일 포함
  - (미리보기는 의도적으로 noindex — 정식 도메인에서만 index)
- 로컬 production(Vercel과 동일 빌드): **197/197 통과** (tests/last-run.txt), index,follow 확인

## 권한 오류 분석 — Vercel 프로젝트 생성 403
- 증상: create_project / create_git_project / create_deployment 모두 `403 forbidden: You don't have permission to create the project`
- 확인 사항: 계정 jjh92809230(팀 bunyang-ai, Hobby) 인증 정상, GitHub 푸시 정상, 프로젝트 목록 조회는 되지만 **adflow-crm 1개만 보임**
- 원인: Vercel 커넥터(MCP 연결)가 **특정 프로젝트(adflow-crm)에만 접근하도록 범위가 제한**되어 있어 팀 단위 '프로젝트 생성' 권한이 없음
- 해결(택1):
  1. Vercel 커넥터 재연결 시 접근 범위를 "All Projects/팀 전체"로 승인 → 이후 Claude가 생성·배포
  2. 팀 권한 승인 링크(10분 유효, 1회용)로 승인 후 재시도
  3. 사용자가 vercel.com/new 에서 `jjh92809230-star/harrington-mare-rent` Import(Framework: Next.js, 환경변수 NEXT_PUBLIC_SITE_URL) → 생성된 프로젝트에 커넥터 접근 허용 → Claude가 도메인·검증 진행

## 남은 작업
1. Vercel 프로젝트 생성·배포(위 권한 해결 후) → 운영 URL에서 `BASE=… npm test` 재실행
2. harringtonmare-rent.kr 구매(사용자 승인) → docs/DOMAIN_SETUP.md 순서대로 연결
3. 네이버 서치어드바이저 등록·소유확인·사이트맵 제출·수집 요청(docs/NAVER_SEARCH_ADVISOR.md, 사용자 로그인 필요)
4. 정식 오픈 후 GitHub Pages 미리보기 비활성화
5. 보류: 실거래가 API(MOLIT_API_KEY) / 확인 필요: 개인정보 처리방침 문구, 공식 평면도·임대 유형·보증금 자료
