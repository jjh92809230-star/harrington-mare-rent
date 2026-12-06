import Link from "next/link";
import type { ReactNode } from "react";
import { Closing, Header, Hero, JsonLd, RelatedLinks } from "./ui";
import { graphFor, type Crumb, type QA } from "@/lib/seo";
import type { Img } from "@/lib/site";

type Props = {
  path: string;
  title: string;
  description: string;
  h1: ReactNode;
  eyebrow: string;
  lead: ReactNode;
  img: Img;
  crumbName?: string;
  chips?: string[];
  faq?: QA[];
  children: ReactNode;
  showRegisterCta?: boolean;
};

export default function PageShell({ path, title, description, h1, eyebrow, lead, img, crumbName, chips, faq, children, showRegisterCta = true }: Props) {
  const crumbs: Crumb[] | undefined = crumbName ? [{ path: "/", name: "홈" }, { path, name: crumbName }] : undefined;
  return (
    <>
      <JsonLd data={graphFor({ path, title, description, crumbs, faq })} />
      <Header current={path} />
      <main id="main">
        <Hero img={img} eyebrow={eyebrow} title={h1} lead={lead} crumbs={crumbs} chips={chips} sub={path !== "/"} />
        {children}
        <section className="paper">
          <div className="wrap">
            {showRegisterCta && (
              <div className="register-grid">
                <div>
                  <p className="eyebrow">CONTACT</p>
                  <h2 style={{ fontSize: "clamp(22px,2.6vw,30px)", margin: "8px 0" }}>해링턴마레 민간임대 관심고객 등록 · 방문예약</h2>
                  <p style={{ margin: 0, color: "var(--muted)" }}>이름과 연락처를 남기면 모집 세대·임대조건·방문 일정을 안내해 드립니다.</p>
                </div>
                <div className="actions">
                  <Link className="btn" href="/reservation/#register">관심고객 등록하기</Link>
                  <Link className="btn" style={{ background: "#fff", borderColor: "#cfd4d8" }} href="/reservation/#visit">방문예약 신청하기</Link>
                </div>
              </div>
            )}
            <RelatedLinks exclude={path} />
          </div>
        </section>
        <Closing />
      </main>
    </>
  );
}
