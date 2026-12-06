import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, SITE_NAME, asset } from "@/lib/site";
import { BottomBar, Footer } from "@/components/ui";

const naver = process.env.NAVER_SITE_VERIFICATION?.trim();
const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "해링턴마레 민간임대",
  icons: { icon: asset("/favicon.svg") },
  formatDetection: { telephone: false },
  verification: {
    ...(google ? { google } : {}),
    ...(naver ? { other: { "naver-site-verification": naver } } : {}),
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b1622" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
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
