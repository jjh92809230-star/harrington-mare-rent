import PageShell from "@/components/PageShell";
import { FactsTable, Head2, Src } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/deposit-loan/";
const title = "해링턴마레 임대보증금·대출 안내 | 보증금 보증·버팀목 면적 기준";
const description =
  "해링턴마레 민간임대 임대보증금 보증 가입 의무, 임대료 증액 5% 상한, 버팀목 전세자금대출 전용 85㎡ 이하 면적 기준과 대출 상담 순서를 안내합니다.";

export const metadata = pageMetadata({ path, title, description });

export default function DepositLoan() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.exterior}
      crumbName="보증금·대출"
      eyebrow="DEPOSIT · LOAN"
      h1={<>해링턴마레 민간임대<br />임대보증금·대출 안내</>}
      lead="보증금 액수와 대출 금리는 게시하지 않습니다. 계약 전에 꼭 확인할 법정 기준과 대출 확인 순서를 정리했습니다."
    >
      <section aria-labelledby="s-deposit">
        <div className="wrap">
          <Head2 id="s-deposit" eyebrow="DEPOSIT" title="해링턴마레 임대보증금 안내 원칙">
            임대보증금, 월 임대료, 계약기간은 모집 시기와 계약자료에 따라 달라질 수 있습니다. 상담 때 최신 계약자료로 안내합니다.
          </Head2>
          <FactsTable
            caption="해링턴마레 임대조건 안내 방식"
            rows={[
              ["임대보증금·월 임대료", "상담 시 최신 계약자료로 안내(사이트 미게시)"],
              ["계약기간·갱신", "계약서로 확인"],
              ["분양전환", "해당 여부와 조건을 계약서로 확인"],
            ]}
          />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-protect">
        <div className="wrap">
          <Head2 id="s-protect" eyebrow="PROTECTION" title="등록 민간임대주택 임차인 보호 기준">
            「민간임대주택에 관한 특별법」에 따른 일반 기준입니다. 해당 세대가 등록 민간임대주택인지 계약 전에 확인하세요.
          </Head2>
          <div className="cards">
            <div className="card"><h3>임대료 증액 5% 이내</h3><p>임대료는 전 임대료의 5%를 넘겨 올릴 수 없으며, 신규 계약이나 재계약 때도 적용됩니다.</p></div>
            <div className="card"><h3>증액 후 1년 내 재증액 금지</h3><p>임대차계약이나 약정한 임대료 증액이 있은 뒤 1년 안에는 다시 증액할 수 없습니다.</p></div>
            <div className="card"><h3>임대보증금 보증 가입</h3><p>임대사업자는 임대보증금 보증에 가입해야 하며(법 제49조), 보증 정보는 렌트홈에서 열람할 수 있습니다.</p></div>
          </div>
          <Src keys={["molitRent", "mtRenthome", "law"]} />
          <p className="note">증액 비율은 법이 정한 5% 범위 안에서 조례로 달리 정할 수 있습니다.</p>
        </div>
      </section>

      <section aria-labelledby="s-loan">
        <div className="wrap grid2">
          <div>
            <Head2 id="s-loan" eyebrow="LOAN" title="버팀목 전세자금대출 면적 기준과 해링턴마레">
              주택도시기금 버팀목 전세자금대출은 임차 전용면적 85㎡ 이하 주택이 대상입니다.
            </Head2>
            <FactsTable
              caption="해링턴마레 타입별 면적 기준 해당 여부"
              rows={[
                ["39타입", "전용 37㎡ → 85㎡ 이하 기준 충족"],
                ["49타입", "전용 48㎡ → 85㎡ 이하 기준 충족"],
                ["그 밖의 요건", "무주택 세대주 여부, 소득·자산 기준 등은 상품별로 확인"],
              ]}
            />
            <Src keys={["ggLoan", "existing"]} />
          </div>
          <div>
            <div className="callout">
              <b>금리·한도를 적지 않은 이유</b><br />
              대출 금리, 한도, 소득 기준은 상품과 시기에 따라 자주 바뀝니다. 오래된 숫자로 판단하지 않도록 적지 않았습니다. 최신 기준은 아래 공식 창구에서 확인하세요.
            </div>
            <ul className="checklist">
              <li><a href="https://nhuf.molit.go.kr/" target="_blank" rel="noopener nofollow">주택도시기금</a> · 버팀목 전세자금 상품 안내</li>
              <li><a href="https://enhuf.molit.go.kr/" target="_blank" rel="noopener nofollow">기금e든든</a> · 대출 자격 확인과 온라인 신청</li>
              <li><a href="https://www.khug.or.kr/" target="_blank" rel="noopener nofollow">주택도시보증공사(HUG)</a> · 전세 관련 보증</li>
              <li><a href="https://www.hf.go.kr/" target="_blank" rel="noopener nofollow">한국주택금융공사(HF)</a> · 전세자금 보증</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="paper" aria-labelledby="s-loan-steps">
        <div className="wrap">
          <Head2 id="s-loan-steps" eyebrow="PROCESS" title="해링턴마레 전세대출 상담 순서">
            민간임대 계약은 임대사업자의 서류 협조가 필요할 수 있으므로 계약 전에 은행 상담을 먼저 받는 것이 안전합니다.
          </Head2>
          <ol className="steps">
            <li><strong>자격 사전 확인</strong>기금e든든 또는 수탁은행에서 무주택·소득·자산 요건을 먼저 확인합니다.</li>
            <li><strong>임대조건 확인</strong>상담으로 보증금, 계약기간, 입주 가능 시기를 확인합니다.</li>
            <li><strong>은행 취급 여부 확인</strong>해당 민간임대 계약에 대출이 취급되는지, 필요한 임대인 서류가 무엇인지 확인합니다.</li>
            <li><strong>계약과 대출 신청</strong>계약서 작성 후 은행이 정한 기간 안에 대출을 신청합니다.</li>
          </ol>
        </div>
      </section>
    </PageShell>
  );
}
