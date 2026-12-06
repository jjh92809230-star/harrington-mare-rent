import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

// PREVIEW_EXPORT=1 이면 정적 파일(out/)로 내보낸다(GitHub Pages 임시 미리보기용). Vercel 배포에는 영향 없음.
const exportMode = process.env.PREVIEW_EXPORT === "1";
const basePath = process.env.PREVIEW_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(exportMode ? { output: "export" as const } : {}),
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true }, // 이미지는 scripts/convert-images.mjs로 미리 WebP 변환
  ...(exportMode ? {} : { headers, redirects }),
};

// 대표 도메인. Vercel 기본 주소(*.vercel.app)로 들어온 요청을 대표 도메인으로 영구(308) 이동한다.
// 대표 도메인 DNS(A 216.150.1.1)·SSL 정상 확인 후 활성화(2026-12-06). Vercel Production 배포에서 기본 동작,
// 환경변수 CANONICAL_REDIRECT=0 이면 끈다. Host가 *.vercel.app 인 요청에만 적용되므로 대표 도메인 자체는 영향 없음.
const CANONICAL = (process.env.NEXT_PUBLIC_SITE_URL || "https://harringtonmare-rent.kr").replace(/\/+$/, "");
const canonicalRedirect =
  process.env.CANONICAL_REDIRECT === "1" ||
  (process.env.VERCEL_ENV === "production" && process.env.CANONICAL_REDIRECT !== "0");

async function redirects() {
  if (!canonicalRedirect) return [];
  const has = [{ type: "host" as const, value: "(?<sub>.+)\\.vercel\\.app" }];
  // trailingSlash 사용: 페이지(/overview/)는 슬래시를 유지해 한 번에 최종 주소로 이동, 파일(/sitemap.xml)은 그대로.
  return [
    { source: "/", has, destination: `${CANONICAL}/`, permanent: true },
    { source: "/:path+/", has, destination: `${CANONICAL}/:path+/`, permanent: true },
    { source: "/:path*", has, destination: `${CANONICAL}/:path*`, permanent: true },
  ];
}

async function headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Vercel 미리보기(Preview) 배포는 검색 색인 금지. 운영(Production) 배포에는 적용되지 않음.
      ...(process.env.VERCEL_ENV === "preview" ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : []),
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // 관리자·API 경로는 존재하지 않지만 혹시 생기더라도 색인되지 않도록 차단
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
}

export default nextConfig;
