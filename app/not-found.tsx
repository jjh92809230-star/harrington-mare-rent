import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/ui";
import { NAV } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "페이지를 찾을 수 없습니다 | 해링턴마레 민간임대" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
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
      </main>
    </>
  );
}
