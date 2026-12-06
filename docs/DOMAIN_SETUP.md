# 독립 도메인 연결 준비 — harringtonmare-rent.kr

조회일 2026-12-06(KISA RDAP): **미등록 → 구매 가능**. 결제는 사용자 승인 후에만 진행한다.
.kr은 Vercel에서 판매하지 않으므로 가비아·후이즈·카페24 등 국내 등록대행자에서 구매한다.

## 대표 주소 정책
- 대표(정식) 주소: `https://harringtonmare-rent.kr` (www 없는 주소)
- `https://www.harringtonmare-rent.kr` → 대표 주소로 308 리다이렉트(Vercel 도메인 설정에서 지정)
- http → https 자동 전환(Vercel 기본)

## 순서
1. 등록대행자에서 harringtonmare-rent.kr 구매(사용자 승인 필요)
2. Vercel 프로젝트 `harrington-mare-rent` → Settings → Domains
   - `harringtonmare-rent.kr` 추가(Production)
   - `www.harringtonmare-rent.kr` 추가 → "Redirect to harringtonmare-rent.kr" 선택
3. 등록대행자 DNS 관리에서 레코드 입력

   | 호스트 | 타입 | 값 |
   |---|---|---|
   | @ (루트) | A | 76.76.21.21 |
   | www | CNAME | cname.vercel-dns.com |

   ※ Vercel 화면에 프로젝트 전용 값(예: `xxxx.vercel-dns-017.com`)이 표시되면 그 값을 우선 사용.
4. Vercel이 DNS 확인 후 SSL 인증서를 자동 발급(보통 수 분~1시간)
5. Vercel 환경변수 `NEXT_PUBLIC_SITE_URL=https://harringtonmare-rent.kr` 설정 → **Redeploy**
   (canonical, OG URL, sitemap.xml, robots.txt의 Sitemap 주소가 모두 새 도메인으로 바뀜)
6. 확인
   ```bash
   curl -I https://harringtonmare-rent.kr/
   curl -I https://www.harringtonmare-rent.kr/      # 308 → https://harringtonmare-rent.kr/
   curl -s https://harringtonmare-rent.kr/robots.txt
   curl -s https://harringtonmare-rent.kr/sitemap.xml
   BASE=https://harringtonmare-rent.kr npm test
   ```

## 주의
- 기존 ChatGPT 사이트(uam-harrington-mare-rent.jjh92809230.chatgpt.site)는 연결·리다이렉트하지 않는다.
- 임시 미리보기(GitHub Pages)는 noindex이며, 정식 도메인 오픈 후 비활성화한다.
