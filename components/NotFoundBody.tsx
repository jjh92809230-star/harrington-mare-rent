"use client";

// 404 안내 문구는 클라이언트 컴포넌트에 둔다.
// app/not-found.tsx의 내용은 Next.js가 모든 정상 페이지 HTML(RSC 데이터)에 함께 넣기 때문에,
// 서버 컴포넌트에 "페이지를 찾을 수 없습니다" 문구를 두면 검색로봇(네이버 Yeti)이 정상 페이지를
// '소프트 404'로 판단할 수 있다. 클라이언트 컴포넌트로 두면 문구는 JS 청크에만 있고,
// 실제 404 응답 페이지에서만 서버 렌더링(SSR)되어 HTML에 나타난다.
import Link from "next/link";
import { NAV } from "@/lib/site";

export default function NotFoundBody() {
  return (
    <section className="not-found">
      <div className="wrap">
        <p className="eyebrow">HARRINGTON MARE</p>
        <h1>페이지를 찾을 수 없습니다</h1>
        <p>주소가 바뀌었거나 없는 페이지입니다. 아래 안내 페이지를 이용해 주세요.</p>
        <div className="actions" style={{ justifyContent: "center", marginTop: 20 }}>
          <Link className="btn" href="/">홈으로 이동</Link>
        </div>
        <ul className="toc" style={{ justifyContent: "center", marginTop: 28 }}>
          {NAV.map((n) => (<li key={n.href}><Link href={n.href}>{n.label}</Link></li>))}
        </ul>
      </div>
    </section>
  );
}
