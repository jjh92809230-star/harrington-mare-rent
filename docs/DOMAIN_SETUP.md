# 독립 도메인 연결 — harringtonmare-rent.kr (호스팅케이알)

대표 주소: **https://harringtonmare-rent.kr/** (www 없는 주소)
- `www.harringtonmare-rent.kr` → 대표 주소로 308 영구 이동(Vercel Domains 설정)
- `*.vercel.app` 기본 주소 → 대표 주소로 308 영구 이동(코드: next.config.ts)
- 기존 ChatGPT 사이트(uam-harrington-mare-rent.jjh92809230.chatgpt.site)는 연결·리다이렉트하지 않는다.

> **A 레코드 값은 216.150.1.1** — 사용자가 Vercel 관리 화면(프로젝트 harrington-mare-rent → Settings → Domains)에서 직접 확인한 지정 IP.
> 과거 문서의 76.76.21.21은 사용하지 않는다.

## 사용자 완료 작업 (2026-12-06)
- Vercel 프로젝트 harrington-mare-rent → Domains에 `harringtonmare-rent.kr` 추가
- 호스팅케이알 DNS: `A  @  216.150.1.1  TTL 180`
- 네임서버: 호스팅케이알 유지(ns1~ns4.hosting.co.kr), 파킹·포워딩 OFF

## DNS 확인 결과 (2026-12-06, Google·Cloudflare DoH)
| 항목 | 결과 |
|---|---|
| NS (권한) | ns1~ns4.hosting.co.kr |
| SOA | ns1.hosting.co.kr, serial 2, negative TTL 180 |
| @ A | **216.150.1.1** (dns.google, cloudflare-dns.com 모두 동일 → 전파 완료) |
| @ AAAA / CAA / MX / TXT | 없음 (CAA 없음 → 인증서 발급 제한 없음) |
| www | **NXDOMAIN(레코드 없음)** → 아래 "www 추가" 필요 |

## HTTP/HTTPS 확인 결과
- (인증서 발급 전) `http://harringtonmare-rent.kr/` → 200, `server: Vercel`, 신규 사이트 HTML(title 일치), robots.txt·sitemap.xml 200
- `/.well-known/acme-challenge/` → Vercel ACME 응답(인증서 발급 경로 정상)
- `https://harringtonmare-rent.kr/` → 200, Let's Encrypt 인증서(CN=harringtonmare-rent.kr, 2026-12-06 ~ 2027-03-06, 자동 갱신), http → https 308

## www 추가 (사용자 작업)
1. https://vercel.com/bunyang-ai/harrington-mare-rent/settings/domains
   → **Add Domain** → `www.harringtonmare-rent.kr` → **Redirect to `harringtonmare-rent.kr`**, Status **308 Permanent Redirect** → Save
2. Vercel이 표시하는 www용 **CNAME 값**을 확인(프로젝트별 값이 표시되면 그 값을 그대로 사용)
3. https://www.hosting.kr → 도메인 관리 → harringtonmare-rent.kr → DNS(레코드) 관리 → 레코드 추가

   | 호스트 | 타입 | 값 | TTL |
   |---|---|---|---|
   | www | CNAME | Vercel 화면의 CNAME 값 (화면에 별도 값이 없으면 `cname.vercel-dns.com.`) | 180 |

   - 기존 `@ A 216.150.1.1`은 그대로 둔다. 다른 레코드는 삭제하지 않는다.

## vercel.app → 대표 도메인 308 (코드)
- next.config.ts: Vercel Production 배포에서 Host가 `*.vercel.app`인 요청만 `https://harringtonmare-rent.kr/:path*`로 308.
  대표 도메인 자체에는 적용되지 않음(무한 리다이렉트 없음). 끄려면 환경변수 `CANONICAL_REDIRECT=0`.
- 2026-12-06 대표 도메인 HTTPS 정상 확인 후 활성화 완료(1f4s·기본 alias 모두 308 확인).

## 검증 명령 (Claude 수행)
```bash
curl -sI https://harringtonmare-rent.kr/                       # 200
curl -sI http://harringtonmare-rent.kr/                        # 308 → https
curl -sI https://www.harringtonmare-rent.kr/                   # 308 → https://harringtonmare-rent.kr/
curl -sI https://harrington-mare-rent-1f4s.vercel.app/         # 308 → https://harringtonmare-rent.kr/
NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt BASE=https://harringtonmare-rent.kr EXPECT_INDEX=1 EXPECT_CANONICAL=https://harringtonmare-rent.kr npm test
```

## 정리
- GitHub Pages 임시 미리보기 종료 완료(gh-pages 빈 사이트로 교체, 전 경로 404 확인).
