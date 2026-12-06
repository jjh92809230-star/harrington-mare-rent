import PageShell from "@/components/PageShell";
import { Head2 } from "@/components/ui";
import { FAQ } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/faq/";
const title = "해링턴마레 민간임대 FAQ | 자주 묻는 질문 13가지";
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
      eyebrow="FAQ"
      h1={<>해링턴마레 민간임대<br />자주 묻는 질문</>}
      lead="상담에서 자주 받는 질문을 모았습니다. 확인되지 않은 조건은 확인 방법을 안내합니다."
      faq={FAQ}
    >
      <section aria-labelledby="s-faq">
        <div className="wrap">
          <Head2 id="s-faq" eyebrow="QUESTIONS" title={`해링턴마레 민간임대 질문 ${FAQ.length}가지`} />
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
