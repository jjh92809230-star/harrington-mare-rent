import Link from "next/link";
import PageShell from "@/components/PageShell";
import { Head2, Src } from "@/components/ui";
import { pageMetadata, type QA } from "@/lib/seo";
import { IMAGES, pyeong } from "@/lib/site";

const path = "/guide/busan-small-apartment/";
const title = "부산 소형아파트 임대 안내 | 1인가구·신혼부부 전세·민간임대 비교 - 해링턴마레";
const description =
  "부산에서 신축 소형아파트를 전세나 임대로 찾는 1인가구·신혼부부·무주택자를 위해 일반 전세, 민간임대, 공공임대의 차이와 확인 순서를 정리했습니다. 남구 우암동 해링턴마레 39·49타입 정보 포함.";

export const metadata = pageMetadata({ path, title, description });

const faq: QA[] = [
  { q: "1인 가구도 민간임대아파트를 신청할 수 있나요?", a: "세대원 수를 제한하는지는 모집 공고마다 다릅니다. 공고의 신청 자격에서 세대주·세대원 요건, 연령, 무주택 여부를 확인하세요." },
  { q: "신혼부부는 어떤 임대주택부터 알아보면 좋나요?", a: "소득·자산 요건에 맞는다면 마이홈포털에서 신혼부부 대상 공공임대 공고를 먼저 확인하고, 요건이 맞지 않거나 원하는 지역에 공고가 없다면 민간임대와 일반 전세를 함께 비교하는 순서가 효율적입니다." },
  { q: "전용 37㎡와 48㎡는 몇 평인가요?", a: `전용 37㎡는 약 ${pyeong(37)}평, 48㎡는 약 ${pyeong(48)}평입니다. 광고의 평형은 공용면적을 더한 공급면적 기준일 수 있으므로 전용면적으로 비교하세요.` },
  { q: "부산 남구에 소형 임대 세대가 있는 신축 대단지가 있나요?", a: "남구 우암동 해링턴마레(2,205세대)에 2023년 입주자모집공고 기준 임대 222세대가 있으며 39타입과 49타입으로 구성됩니다. 현재 모집 세대와 조건은 상담으로 확인해야 합니다." },
];

export default function Guide() {
  return (
    <PageShell path={path} title={title} description={description} img={IMAGES.exterior} crumbName="부산 소형아파트 임대 안내" heading="부산 소형아파트 임대 안내" lead="1인가구 · 신혼부부 · 무주택자" faq={faq}>
      <section aria-labelledby="s-compare">
        <div className="wrap">
          <Head2 id="s-compare" title="전세, 민간임대, 공공임대는 무엇이 다른가요?" />
          <p>
            가장 큰 차이는 <strong>집주인이 누구인지와 신청 자격</strong>입니다. 일반 전세는 자격 제한 없이 집주인과 계약하고, 공공임대는 소득·자산 요건을 충족해야 합니다.
            민간임대는 그 사이에서 유형과 모집 공고에 따라 자격이 달라집니다.
          </p>
          <div className="table-wrap">
            <table className="wide">
              <caption>소형아파트 임대 방식 비교</caption>
              <thead><tr><th scope="col">구분</th><th scope="col">일반 전세·월세</th><th scope="col">등록 민간임대</th><th scope="col">공공임대</th></tr></thead>
              <tbody>
                <tr><th scope="row">임대인</th><td>개인·법인</td><td>등록 임대사업자</td><td>LH·지방공사 등</td></tr>
                <tr><th scope="row">신청 자격</th><td>별도 자격 없음</td><td>유형·공고별로 다름</td><td>무주택·소득·자산 등</td></tr>
                <tr><th scope="row">거주 기간</th><td>기본 2년, 갱신요구권 1회(2년)</td><td>계약기간과 임대의무기간 확인</td><td>유형별로 정해짐</td></tr>
                <tr><th scope="row">임대료 증액</th><td>갱신요구권 행사 시 5% 이내</td><td>5% 이내</td><td>공급기관 기준</td></tr>
                <tr><th scope="row">확인할 곳</th><td>등기부등본·확정일자</td><td>렌트홈·모집 공고</td><td>마이홈포털·공급기관 공고</td></tr>
              </tbody>
            </table>
          </div>
          <Src keys={["leaseLaw", "law", "myhome"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-who">
        <div className="wrap">
          <Head2 id="s-who" title="가구 상황별로 무엇을 먼저 봐야 하나요?" />
          <div className="cards">
            <div className="card"><h3>1인 가구</h3><p>전용면적, 관리비, 수납과 대중교통을 먼저 비교하세요. 면적이 작을수록 월 고정비에서 관리비 비중이 커집니다.</p></div>
            <div className="card"><h3>신혼부부</h3><p>방 개수와 발코니 확장 여부, 앞으로 필요한 거주 기간, 주변 학교를 함께 확인하세요.</p></div>
            <div className="card"><h3>무주택자</h3><p>임차로 거주하는 동안의 주택 소유 판단과 청약 자격은 개인 상황에 따라 다르므로 청약홈에서 확인하세요.</p></div>
          </div>
          <Src keys={["applyhome"]} />
        </div>
      </section>

      <section aria-labelledby="s-steps">
        <div className="wrap">
          <Head2 id="s-steps" title="부산 신축 소형아파트, 어떤 순서로 알아보나요?" />
          <ol className="steps">
            <li><strong>필요한 면적 정하기</strong>공급면적이 아닌 전용면적으로 비교합니다.</li>
            <li><strong>자격 확인</strong>무주택·소득 요건이 맞으면 <a href="https://www.myhome.go.kr/" target="_blank" rel="noopener nofollow">마이홈포털</a>에서 공공임대부터 확인합니다.</li>
            <li><strong>공고와 등록 확인</strong>민간임대는 모집 공고와 <a href="https://www.renthome.go.kr/" target="_blank" rel="noopener nofollow">렌트홈</a> 등록 내용을 대조합니다.</li>
            <li><strong>총 주거비 계산</strong>보증금 마련 비용, 월 임대료, 관리비를 더해 비교합니다.</li>
            <li><strong>보증금 보호 확인</strong>등기부등본, 보증 가입 여부, 전입신고와 확정일자 일정을 확인합니다.</li>
          </ol>
          <Src keys={["myhome", "renthome"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-mare">
        <div className="wrap">
          <Head2 id="s-mare" title="부산 남구 해링턴마레의 소형 임대 세대" />
          <p>
            부산 남구 우암동 해링턴마레에는 39타입(전용 37㎡) 148세대와 49타입(전용 48㎡) 74세대가 임대 물량으로 기재되어 있습니다(2023년 입주자모집공고 기준).
            현재 모집 여부, 전세형 계약 가능 여부, 신청 자격은 공개 자료로 확인되지 않아 상담으로 안내합니다.
          </p>
          <p>
            <Link href="/floor-plan/">39·49타입 평면안내</Link> · <Link href="/location/">우암동 입지환경</Link> · <Link href="/guide/private-rental-10-year/">10년 장기 민간임대 안내</Link> · <Link href="/reservation/#visit">방문예약</Link>
          </p>
          <Src keys={["existing"]} />
        </div>
      </section>

      <section aria-labelledby="s-faq">
        <div className="wrap">
          <Head2 id="s-faq" title="부산 소형아파트 임대 자주 묻는 질문" />
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <p className="note">작성 기준일 2026년 12월 30일. 제도와 모집 조건은 바뀔 수 있으니 각 기관의 최신 안내를 확인하세요.</p>
        </div>
      </section>
    </PageShell>
  );
}
