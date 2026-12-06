import PageShell from "@/components/PageShell";
import { Head2 } from "@/components/ui";
import { FAQ } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/faq/";
const title = "해링턴마레 민간임대 자주 묻는 질문";
const description =
  "해링턴마레 민간임대 자주 묻는 질문: 위치, 전체 규모, 임대 세대수, 39·49타입 면적, 입주 시기, 자격조건, 전세대출, 임대료 증액, 보증금 보호, 학교, 방문예약, 상담 방법.";

export const metadata = pageMetadata({ path, title, description });

export default function FaqPage() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.night}
      crumbName="FAQ"
      heading={"자주 묻는 질문"}
      lead={"해링턴마레 민간임대 Q&A"}
      faq={FAQ}
    >
      <section aria-labelledby="s-faq">
        <div className="wrap">
          <Head2 id="s-faq" title="해링턴마레 민간임대 Q&A" />
          <div className="faq">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i < 3}>
                <summary><h3 style={{ fontSize: "inherit", margin: 0, color: "inherit" }}>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
