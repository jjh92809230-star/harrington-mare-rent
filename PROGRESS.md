# PROGRESS — 해링턴마레 민간임대 독립 홈페이지

최종 갱신: 2026-12-06

## 완료
- Next.js 15.5.29 + TypeScript App Router 프로젝트 구성, 13개 경로 모두 정적 생성(SSG)
- 페이지: 홈, 사업개요·특장점, 입지환경(교통/생활/교육/북항), 평면·면적(전용/실사용), 실거래가(데이터 대기), 자격조건, 보증금·대출, 계약·입주 절차, FAQ 13개, 방문예약·관심고객 등록, 개인정보 처리방침, 404
- 기존 사이트 디자인(네이비·골드·텍스트 로고) 재사용, 원본 투시도·조감도 → WebP(35~206KB) 변환
- 하단 고정 버튼(전화상담·문자상담·네이버 톡톡), 관심고객 등록·방문예약 양식(개인정보 동의 필수, 서버 저장 없음)
- SEO: 페이지별 title/description/canonical/OG/Twitter, H1 1개, 이미지 alt, JSON-LD(WebSite·WebPage·ApartmentComplex·BreadcrumbList·FAQPage), 내부 링크(관련 안내 블록)
- robots.txt / sitemap.xml 실제 파일 응답, 네이버 인증 메타태그 환경변수 지원(검증 완료)
- 국토교통부 실거래가 수집 스크립트(키 등록 시 빌드에서 자동 반영)
- 기존 홈페이지: 수정·삭제·리다이렉트 없음(읽기 전용 참고만)

## 테스트 결과 (로컬 production 빌드, tests/last-run.txt)
- 197/197 통과
- robots.txt 200 text/plain, sitemap.xml 200 application/xml (HTML 아님)
- 모든 페이지 JS 비활성 상태에서 H1·본문 노출, 메타·구조화 데이터 정상
- 모바일(390px)·PC(1440px) 가로 넘침 없음, CLS < 0.1, 하단 고정 바 표시
- 전화/문자/톡톡 링크, 등록·방문예약 폼(동의 미체크 차단, iOS `&body=`, Android `smsto:`), 내부 링크·이미지 전부 200, 404 상태코드·noindex

## 도메인 조회 (KISA RDAP, 2026-12-06)
- harringtonmare.kr — 등록됨(2026-11-09 등록, dns-parking 네임서버) → 사용자 소유인지 확인 필요
- harringtonmare.co.kr — 등록됨(2026-05-27, cafe24 네임서버, 이전 금지 상태) → 사용 불가
- harringtonmare-rent.kr — 미등록(구매 가능, 가비아 등 .kr 등록대행자) → 결제는 사용자 승인 후

## 미완료 / 사용자 승인·권한 필요
1. GitHub push: Claude GitHub App 설치 또는 GitHub 재연결 필요
2. Vercel 프로젝트 생성: MCP 계정에 프로젝트 생성 권한 없음(403) → 사용자 대시보드에서 Import 필요
3. 도메인 선택·구매(승인 필요) → Vercel 도메인 추가, DNS(A 76.76.21.21 / CNAME cname.vercel-dns.com), SSL 자동, www↔non-www 한쪽 리다이렉트, `NEXT_PUBLIC_SITE_URL` 설정 후 재배포
4. 네이버 서치어드바이저: 사이트 등록 → HTML 태그 값을 `NAVER_SITE_VERIFICATION`에 넣고 재배포 → 소유확인 → sitemap.xml 제출 → 웹페이지 수집 요청 (사용자 로그인 필요)
5. 실거래가: 공공데이터포털에서 '국토교통부_아파트 매매 실거래가 자료', '아파트 전월세 실거래가 자료' 활용신청 → `MOLIT_API_KEY` 설정 → 재배포
6. 개인정보 처리방침 문구는 표준 템플릿 → 운영자 확인 필요
7. 39·49타입 공식 평면도, 임대 유형·자격·보증금은 공식 자료 확보 시 반영

## 다음 단계
- 권한 확보 후 push → Vercel Import → 미리보기 URL에서 tests 재실행(BASE=미리보기 URL)
