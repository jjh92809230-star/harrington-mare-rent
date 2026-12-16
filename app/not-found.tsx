import type { Metadata } from "next";
import { Header } from "@/components/ui";
import NotFoundBody from "@/components/NotFoundBody";

// 주의: 이 파일(서버 컴포넌트)에는 '찾을 수 없음' 같은 오류 문구를 직접 쓰지 않는다(components/NotFoundBody.tsx 설명 참고).
export const metadata: Metadata = { title: { absolute: "페이지를 찾을 수 없습니다 | 해링턴마레 민간임대" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <NotFoundBody />
      </main>
    </>
  );
}
