import Link from "next/link";
import type { ReactNode } from "react";
import { Closing, EYEBROW, Header, Hero, JsonLd, RelatedLinks } from "./ui";
import { graphFor, type Crumb, type QA } from "@/lib/seo";
import type { Img } from "@/lib/site";

type Props = {
  path: string;
  title: string;
  description: string;
  heading: ReactNode;
  subtitle?: ReactNode;
  lead?: ReactNode;
  img: Img;
  crumbName?: string;
  faq?: QA[];
  children: ReactNode;
  showRegisterCta?: boolean;
};

export default function PageShell({ path, title, description, heading, subtitle, lead, img, crumbName, faq, children, showRegisterCta = true }: Props) {
  const crumbs: Crumb[] | undefined = crumbName ? [{ path: "/", name: "홈" }, { path, name: crumbName }] : undefined;
  return (
    <>
      <JsonLd data={graphFor({ path, title, description, crumbs, faq })} />
      <Header current={path} />
      <main id="main">
        <Hero img={img} heading={heading} subtitle={subtitle} lead={lead} crumbs={crumbs} main={path === "/"} />
        {children}
        <section className="paper">
          <div className="wrap">
            {showRegisterCta && (
              <div className="register-grid">
                <div>
                  <p className="eyebrow">{EYEBROW}</p>
                  <h2 style={{ fontSize: "clamp(24px,2.8vw,34px)", margin: "8px 0" }}>관심고객 등록 · 방문예약</h2>
                  <p style={{ margin: 0, color: "var(--muted)" }}>연락처를 남겨 주시면 모집 일정과 방문 상담을 안내해 드립니다.</p>
                </div>
                <div className="actions">
                  <Link className="btn btn-primary" href="/reservation/#register">관심고객 등록</Link>
                  <Link className="btn btn-navy" href="/reservation/#visit">방문예약</Link>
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
