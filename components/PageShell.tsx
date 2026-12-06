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
};

export default function PageShell({ path, title, description, heading, subtitle, lead, img, crumbName, faq, children }: Props) {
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
            <RelatedLinks exclude={path} />
          </div>
        </section>
        <Closing />
      </main>
    </>
  );
}
