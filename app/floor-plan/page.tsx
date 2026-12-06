import PageShell from "@/components/PageShell";
import { Head2, Photo, Src } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { IMAGES, pyeong } from "@/lib/site";

const path = "/floor-plan/";
const title = "해링턴마레 타입별 평면도·면적 분석 | 39타입·49타입 전용면적";
const description =
  "해링턴마레 민간임대 39타입(전용 37㎡, 148세대)·49타입(전용 48㎡, 74세대)의 평 환산, 전용·실사용 면적의 의미, 세대 비중과 평면 확인 체크리스트를 정리했습니다.";

export const metadata = pageMetadata({ path, title, description });

const T39 = 148, T49 = 74, TOT = T39 + T49;
const pct = (n: number) => ((n / TOT) * 100).toFixed(1);

export default function FloorPlan() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.exterior}
      crumbName="평면·면적"
      eyebrow="FLOOR PLAN · AREA"
      h1={<>해링턴마레 타입별 평면<br />전용면적·실사용 면적 분석</>}
      lead="전용 37㎡와 48㎡, 두 임대 타입의 면적과 세대 구성을 숫자로 비교했습니다."
    >
      <section aria-labelledby="s-area">
        <div className="wrap">
          <Head2 id="s-area" eyebrow="AREA" title="해링턴마레 39·49타입 전용면적과 세대 비중">
            공개 단지자료의 전용면적 표기를 기준으로 평 환산값과 임대 222세대 안에서의 비중을 계산했습니다.
          </Head2>
          <div className="table-wrap">
            <table className="wide">
              <caption>해링턴마레 임대 타입별 전용면적·세대수</caption>
              <thead>
                <tr><th scope="col">타입</th><th scope="col" className="num">전용면적</th><th scope="col" className="num">평 환산</th><th scope="col" className="num">세대수</th><th scope="col" className="num">비중</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">39타입</th><td className="num">37㎡</td><td className="num">약 {pyeong(37)}평</td><td className="num">{T39}세대</td><td className="num">{pct(T39)}%</td></tr>
                <tr><th scope="row">49타입</th><td className="num">48㎡</td><td className="num">약 {pyeong(48)}평</td><td className="num">{T49}세대</td><td className="num">{pct(T49)}%</td></tr>
                <tr><th scope="row">합계</th><td className="num">—</td><td className="num">—</td><td className="num">{TOT}세대</td><td className="num">100%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note">평 환산은 1평 = 3.3058㎡로 계산했습니다.</p>
          <Src keys={["existing"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-real">
        <div className="wrap grid2">
          <div>
            <Head2 id="s-real" eyebrow="REAL USE AREA" title="전용면적과 실사용 면적의 차이" />
            <h3>전용면적 = 세대 안에서 쓰는 면적</h3>
            <p>전용면적은 방·거실·주방·욕실처럼 한 세대가 단독으로 쓰는 공간의 면적입니다. 계단·복도·엘리베이터 같은 공용면적은 포함하지 않습니다.</p>
            <h3>발코니는 전용면적에 들어가지 않는다</h3>
            <p>발코니(서비스 면적)는 전용면적에 포함되지 않습니다. 발코니 확장이 되어 있다면 실제로 쓰는 공간은 전용면적보다 넓어질 수 있습니다. 해링턴마레 임대 타입의 발코니 면적과 확장 여부는 공개 자료로 확인되지 않았습니다.</p>
            <h3>39타입 vs 49타입: 전용 11㎡ 차이</h3>
            <p>49타입은 39타입보다 전용면적이 11㎡(약 {pyeong(11)}평) 넓고, 비율로는 약 {((48 / 37 - 1) * 100).toFixed(0)}% 더 넓습니다. 같은 구조라면 방 크기나 수납에서 체감 차이가 날 수 있습니다.</p>
            <h3>타입명과 전용면적 표기가 다른 이유</h3>
            <p>‘39·49’라는 타입명과 공개자료의 전용 37㎡·48㎡ 표기는 일치하지 않습니다. 타입명이 어떤 면적 기준으로 붙었는지는 확인되지 않았으므로, 계약서에 적힌 전용면적으로 최종 확인하세요.</p>
          </div>
          <Photo img={IMAGES.aerial} caption="해링턴마레 단지 배치 조감도 · 참고용 CG로 실제와 다를 수 있습니다." />
        </div>
      </section>

      <section aria-labelledby="s-plan">
        <div className="wrap">
          <Head2 id="s-plan" eyebrow="FLOOR PLAN" title="해링턴마레 39·49타입 평면도 안내" />
          <div className="callout">
            <b>평면도 공개 상태</b> · 39·49 임대 타입의 공식 평면도(방·욕실 수, 발코니 확장 여부)는 공개된 자료에서 확인되지 않았습니다. 확인되지 않은 구조는 이 페이지에 그리거나 적지 않았으며, 상담 시 공식 평면도로 안내해 드립니다.
          </div>
          <h3 style={{ marginTop: 28 }}>공식 평면도를 받으면 확인할 6가지</h3>
          <ul className="checklist">
            <li>계약서의 전용면적이 37㎡·48㎡ 표기와 같은지</li>
            <li>방 개수와 욕실 개수, 가족 구성에 맞는지</li>
            <li>발코니 확장 여부와 확장 시 늘어나는 실사용 공간</li>
            <li>붙박이장·주방 수납 등 기본 제공 수납 공간</li>
            <li>배정 동·층·향과 일조, 조망</li>
            <li>기본 제공 가전·옵션과 별도 비용 여부</li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
