# 독립 도메인 연결 — harringtonmare-rent.kr (호스팅케이알)

대표 주소: **https://harringtonmare-rent.kr/** (www 없는 주소)
- `www.harringtonmare-rent.kr` → 대표 주소로 308 영구 이동(Vercel Domains 설정)
- `*.vercel.app` 기본 주소 → 대표 주소로 308 영구 이동(코드: next.config.ts, 환경변수 `CANONICAL_REDIRECT=1`일 때만 동작)

## 현재 DNS 상태 (2026-12-06, dns.google 조회)
| 레코드 | 현재 값 | 비고 |
|---|---|---|
| NS | ns1~ns4.hosting.co.kr | 호스팅케이알 네임서버 사용 중 → 그대로 유지 |
| @ A | 99.83.196.71, 75.2.85.42 | 호스팅케이알 기본(주차/포워딩) 값 → Vercel 값으로 교체 필요 |
| www CNAME | harringtonmare-rent.kr. | Vercel 값으로 교체 |
| MX / TXT / CAA / AAAA | 없음 | 삭제할 다른 서비스 레코드 없음 |

## 1단계 — Vercel에 도메인 추가 (사용자 작업: Claude의 Vercel 커넥터가 이 프로젝트에 접근 권한 없음)
1. https://vercel.com → 팀 bunyang-ai → 프로젝트 **harrington-mare-rent** → **Settings → Domains**
2. **Add Domain** → `harringtonmare-rent.kr` 입력 → Environment: Production → 추천 옵션에서
   "Add www.harringtonmare-rent.kr and redirect to harringtonmare-rent.kr"(www→루트 리다이렉트) 선택 → Add
3. 화면에 표시되는 **DNS Records** 값을 확인(아래 기본값과 다르면 화면 값을 사용)

## 2단계 — 호스팅케이알 DNS 설정 (사용자 작업)
1. https://www.hosting.kr 로그인 → **나의 서비스 → 도메인 → harringtonmare-rent.kr → DNS 레코드 관리**(또는 "네임서버/DNS 설정")
2. 도메인 포워딩/파킹이 켜져 있으면 **해제**(포워딩이 A 레코드를 덮어씀)
3. 레코드 입력

   | 호스트 | 타입 | 값 | TTL |
   |---|---|---|---|
   | @ (비워두기) | A | **76.76.21.21** (Vercel 화면 값 우선) | 600 |
   | www | CNAME | **cname.vercel-dns.com.** (Vercel 화면 값 우선) | 600 |

   - 기존 @ A 2개(99.83.196.71, 75.2.85.42)는 호스팅케이알 기본값이므로 위 값으로 **교체**
   - 그 밖의 레코드(메일 등)가 새로 생겨 있다면 **삭제하지 않음**
4. Vercel Domains 화면에서 두 도메인이 **Valid Configuration** 으로 바뀌고 SSL 발급 완료될 때까지 대기(수 분~최대 48시간, 보통 30분 이내)

## 3단계 — Vercel 환경변수 (사용자 작업, Settings → Environment Variables, Production)
| Key | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://harringtonmare-rent.kr` (코드 기본값과 같음. 설정 생략 가능) |
| `CANONICAL_REDIRECT` | `1` ← **도메인이 HTTPS로 정상 접속된 뒤에만** 추가 |
| `NAVER_SITE_VERIFICATION` | 서치어드바이저에서 받은 content 값 |

추가 후 **Deployments → 최신 배포 ⋯ → Redeploy**.

## 4단계 — 검증 (Claude가 수행)
```bash
curl -sI https://harringtonmare-rent.kr/                       # 200
curl -sI https://www.harringtonmare-rent.kr/                   # 308 → https://harringtonmare-rent.kr/
curl -sI http://harringtonmare-rent.kr/                        # 308 → https
curl -sI https://harrington-mare-rent-1f4s.vercel.app/         # 308 → https://harringtonmare-rent.kr/ (CANONICAL_REDIRECT=1 후)
BASE=https://harringtonmare-rent.kr EXPECT_INDEX=1 EXPECT_CANONICAL=https://harringtonmare-rent.kr npm test
```

## 5단계 — 정리
- 정식 도메인 정상 확인 후 GitHub Pages 임시 미리보기 종료(gh-pages 브랜치 삭제 또는 저장소 Settings → Pages → Unpublish)
- 기존 ChatGPT 사이트(uam-harrington-mare-rent.jjh92809230.chatgpt.site)는 연결·리다이렉트하지 않는다.
