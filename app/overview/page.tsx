import PageShell from "@/components/PageShell";
import { FactsTable, Head2, Photo, Src } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/overview/";
const title = "해링턴마레 사업개요·단지 특장점 | 2,205세대 우암 해링턴마레";
const description =
  "우암 해링턴마레 사업개요: 부산 남구 우암동 198-3번지 일원, 2,205세대·17개 동·최고 36층, 효성중공업·진흥기업 시공. 트리플 브릿지·스카이 커뮤니티 등 단지 특장점을 출처와 함께 정리했습니다.";

export const metadata = pageMetadata({ path, title, description });

export default function Overview() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.exterior}
      crumbName="사업개요"
      eyebrow="PROJECT OVERVIEW"
      h1={<>해링턴마레 사업개요<br />단지 특장점</>}
      lead="공개된 단지 자료와 언론 보도로 확인되는 내용만 정리했습니다."
    >
      <section aria-labelledby="s-summary">
        <div className="wrap grid2">
          <div>
            <Head2 id="s-summary" eyebrow="SUMMARY" title="해링턴마레 사업개요" />
            <FactsTable
              caption="해링턴마레 단지 개요"
              rows={[
                ["단지명", "해링턴마레(해링턴 마레)"],
                ["위치", "부산광역시 남구 우암동 198-3번지 일원"],
                ["전체 세대수", "2,205세대"],
                ["동수·층수", "17개 동 · 지하 5층~지상 최고 36층"],
                ["시공", "효성중공업 · 진흥기업"],
                ["입주자모집공고", "2023년 11월 16일"],
                ["입주 예정", "2026년 12월(최신 공지 확인 필요)"],
              ]}
            />
            <Src keys={["richgo", "existing"]} />
            <p className="note">분양 세대수는 자료마다 표기가 달라(1,382세대·1,983세대 등) 이 사이트에는 적지 않았습니다.</p>
          </div>
          <Photo img={IMAGES.aerial} caption="해링턴마레 단지 배치 조감도 · 참고용 CG로 실제와 다를 수 있습니다." />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-rent">
        <div className="wrap">
          <Head2 id="s-rent" eyebrow="PRIVATE RENTAL" title="해링턴마레 단지 내 민간임대 구성">
            2023년 입주자모집공고에 기재된 임대 물량입니다. 현재 모집 세대는 최신 자료로 확인하세요.
          </Head2>
          <div className="table-wrap">
            <table className="wide">
              <caption>해링턴마레 민간임대 타입별 구성</caption>
              <thead>
                <tr><th scope="col">타입</th><th scope="col" className="num">전용면적(공개자료)</th><th scope="col" className="num">세대수</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">39타입</th><td className="num">37㎡</td><td className="num">148세대</td></tr>
                <tr><th scope="row">49타입</th><td className="num">48㎡</td><td className="num">74세대</td></tr>
                <tr><th scope="row">합계</th><td className="num">—</td><td className="num">222세대</td></tr>
              </tbody>
            </table>
          </div>
          <Src keys={["existing"]} />
        </div>
      </section>

      <section aria-labelledby="s-feature">
        <div className="wrap">
          <Head2 id="s-feature" eyebrow="FEATURES" title="해링턴마레 단지 특장점">
            언론 보도와 단지 자료로 확인되는 특징입니다. 세부 시설 구성은 사업주체의 최신 자료를 확인하세요.
          </Head2>
          <div className="cards">
            <div className="card"><h3>트리플 브릿지</h3><p>고층 동과 동을 잇는 세 개의 브릿지 구조가 보도되었습니다. 외관 투시도에서도 브릿지 형태를 볼 수 있습니다.</p></div>
            <div className="card"><h3>스카이 커뮤니티</h3><p>브릿지 등 고층부를 활용한 스카이 커뮤니티가 소개되었습니다. 이용 방식과 운영 여부는 입주 후 관리규약으로 정해집니다.</p></div>
            <div className="card"><h3>2,205세대 대단지</h3><p>17개 동, 지하 5층~지상 최고 36층 규모의 대단지로 조성됩니다.</p></div>
          </div>
          <Src keys={["heraldBridge", "richgo"]} />
        </div>
      </section>
    </PageShell>
  );
}
