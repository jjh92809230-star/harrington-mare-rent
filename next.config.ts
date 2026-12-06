import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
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
  ...(exportMode ? {} : { headers }),
};

async function headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // 관리자·API 경로는 존재하지 않지만 혹시 생기더라도 색인되지 않도록 차단
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
}

export default nextConfig;
