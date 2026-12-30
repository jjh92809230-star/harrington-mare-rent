import Link from "next/link";
import PageShell from "@/components/PageShell";
import { Head2, Src } from "@/components/ui";
import { pageMetadata, type QA } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/guide/private-rental-10-year/";
const title = "부산 10년 장기 민간임대 안내 | 자격·청약통장·임대기간 - 해링턴마레";
const description =
  "10년 장기 민간임대아파트란 무엇인지, 청약통장과 무주택 요건이 필요한지, 임대료는 얼마나 오를 수 있는지 법령 기준으로 정리했습니다. 부산 남구 우암동 해링턴마레 확인 현황 포함.";

export const metadata = pageMetadata({ path, title, description });

const faq: QA[] = [
  { q: "10년 민간임대는 10년 동안 무조건 살 수 있다는 뜻인가요?", a: "아닙니다. 10년은 임대사업자가 임대를 유지해야 하는 의무기간의 기준입니다. 임차인의 거주 기간은 계약서의 임대차기간과 재계약 조건에 따르며, 의무기간이 이미 지나온 주택이라면 남은 기간은 10년보다 짧습니다." },
  { q: "민간임대아파트는 청약통장이 없어도 되나요?", a: "장기일반민간임대주택은 임대사업자가 정한 기준으로 공급하므로 청약통장을 요구하지 않는 모집도 있습니다. 모집마다 다르니 해당 공고의 신청 자격을 확인하세요." },
  { q: "10년 뒤에 분양받을 수 있나요?", a: "민간임대주택이라고 해서 분양전환이 보장되지는 않습니다. 분양전환 여부, 우선권, 가격 산정 방식이 모집 공고와 계약서에 적혀 있는지 확인해야 합니다." },
  { q: "해링턴마레 임대 세대도 10년 민간임대인가요?", a: "임대의무기간과 유형이 공개된 공식 자료로 확인되지 않아 단정하지 않습니다. 계약 전 렌트홈 등록 내용과 계약서로 확인하세요." },
];

export default function Guide() {
  return (
    <PageShell path={path} title={title} description={description} img={IMAGES.aerial} crumbName="10년 장기 민간임대 안내" heading="10년 장기 민간임대 안내" lead="임대기간 · 자격 · 임대료 기준" faq={faq}>
      <section aria-labelledby="s-what">
        <div className="wrap">
          <Head2 id="s-what" title="10년 장기 민간임대란 무엇인가요?" />
          <p>
            10년 장기 민간임대는 임대사업자가 <strong>10년 이상 임대할 목적</strong>으로 등록한 민간임대주택을 말합니다.
            「민간임대주택에 관한 특별법」 제2조는 이를 공공지원민간임대주택과 장기일반민간임대주택으로 나눕니다.
            다만 분양받거나 사들인 아파트를 임대하는 방식(민간매입임대)은 장기일반민간임대주택에서 제외됩니다.
          </p>
          <div className="table-wrap">
            <table className="wide">
              <caption>민간임대주택 유형별 비교(민간임대주택법 기준)</caption>
              <thead><tr><th scope="col">구분</th><th scope="col">공공지원민간임대주택</th><th scope="col">장기일반민간임대주택</th></tr></thead>
              <tbody>
                <tr><th scope="row">임대 목적 기간</th><td>10년 이상</td><td>10년 이상</td></tr>
                <tr><th scope="row">공급 기준</th><td>국토교통부령으로 정하는 기준</td><td>임대사업자가 정한 기준</td></tr>
                <tr><th scope="row">신청 자격</th><td>법령상 자격 요건 충족 필요</td><td>모집 공고마다 다름</td></tr>
                <tr><th scope="row">임대료 증액</th><td>5% 상한 · 1년 내 재증액 제한</td><td>5% 상한 · 1년 내 재증액 제한</td></tr>
              </tbody>
            </table>
          </div>
          <Src keys={["law", "molitRent"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-who">
        <div className="wrap">
          <Head2 id="s-who" title="청약통장이나 무주택 요건이 필요한가요?" />
          <p>
            <strong>유형에 따라 다릅니다.</strong> 공공지원민간임대주택은 법령에서 정한 임차인 자격을 갖춰야 하고, 임대사업자가 소득 자료 등으로 자격을 확인합니다.
            장기일반민간임대주택은 임대사업자가 정한 기준을 따르므로, 청약통장·무주택·소득 요건이 있는지는 해당 모집 공고를 봐야 알 수 있습니다.
          </p>
          <p>‘청약통장 불필요’, ‘누구나 신청’ 같은 광고 문구만 보고 판단하지 말고 공고문의 ‘신청 자격’ 항목을 직접 확인하세요.</p>
          <Src keys={["law", "applyhome"]} />
        </div>
      </section>

      <section aria-labelledby="s-check">
        <div className="wrap">
          <Head2 id="s-check" title="장기 거주를 원한다면 계약 전에 무엇을 확인하나요?" />
          <ul className="checklist">
            <li>렌트홈에서 임대사업자 등록 여부, 유형, 임대의무기간 시작일</li>
            <li>계약서의 임대차기간과 재계약 조건</li>
            <li>임대료 증액 방식과 시기</li>
            <li>임대보증금 보증 가입 여부와 보증서</li>
            <li>분양전환 조항의 유무와 가격 산정 방식</li>
            <li>중도 해지 조건과 위약금</li>
          </ul>
          <Src keys={["renthome", "law"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-mare">
        <div className="wrap">
          <Head2 id="s-mare" title="부산 남구 우암동 해링턴마레는 어떤가요?" />
          <p>
            해링턴마레는 부산 남구 우암동의 2,205세대 단지이며, 2023년 입주자모집공고 기준 임대 물량은 222세대(39타입 148세대·49타입 74세대)입니다.
          </p>
          <div className="callout">해링턴마레 임대 세대의 민간임대주택 유형, 임대의무기간, 분양전환 여부는 공개된 공식 자료로 확인되지 않았습니다. 이 사이트는 ‘10년’이라고 단정하지 않으며, 상담 시 최신 계약자료로 확인해 안내합니다.</div>
          <p style={{ marginTop: 18 }}>
            <Link href="/qualification/">해링턴마레 자격조건</Link> · <Link href="/contract-process/">계약·입주 절차</Link> · <Link href="/guide/busan-small-apartment/">부산 소형아파트 임대 안내</Link>
          </p>
          <Src keys={["existing"]} />
        </div>
      </section>

      <section aria-labelledby="s-faq">
        <div className="wrap">
          <Head2 id="s-faq" title="10년 민간임대 자주 묻는 질문" />
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <p className="note">작성 기준일 2026년 12월 30일. 법령은 개정될 수 있으니 국가법령정보센터의 최신 조문을 확인하세요.</p>
        </div>
      </section>
    </PageShell>
  );
}
