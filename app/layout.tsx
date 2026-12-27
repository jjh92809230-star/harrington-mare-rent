import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, SITE_NAME, asset } from "@/lib/site";
import { BottomBar, Footer } from "@/components/ui";

const naver = process.env.NAVER_SITE_VERIFICATION?.trim();
// Public Search Console verification tag; retain any existing verification value.
const google = Array.from(new Set(["uBGGNS_tf4iMTQ0O5sdHqzHo8RFYfm8KpdiGntg8ncU", process.env.GOOGLE_SITE_VERIFICATION?.trim()].filter((value): value is string => Boolean(value))));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "해링턴마레 민간임대",
  icons: { icon: asset("/favicon.svg") },
  formatDetection: { telephone: false },
  verification: {
    google,
    ...(naver ? { other: { "naver-site-verification": naver } } : {}),
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b1622" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta name="business-profile-verification" content="tnZ5tuomoQM7HDRLY3NcIDHDC16mfHdraU6Crl2SZ78" />
        {/* 한글 웹폰트: Pretendard 1.3.9(OFL) 자체 호스팅, 동적 서브셋(필요한 글자 파일만 내려받음), font-display: swap */}
        <link rel="stylesheet" href={asset("/fonts/pretendard/pretendard.css")} />
      </head>
      <body>
        <a className="skip" href="#main">본문 바로가기</a>
        {children}
        <Footer />
        <BottomBar />
      </body>
    </html>
  );
}
