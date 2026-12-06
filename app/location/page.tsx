import PageShell from "@/components/PageShell";
import { FactsTable, Head2, Photo, Src } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { ADDRESS, IMAGES } from "@/lib/site";

const path = "/location/";
const title = "해링턴마레 입지환경 | 우암동 교통·생활·교육·북항 재개발";
const description =
  "우암 해링턴마레가 들어서는 부산 남구 우암동 198-3번지 일원의 교통환경, 생활환경, 교육환경(성천초·우암초·대연중), 북항 재개발 현황을 확인된 자료와 출처로 정리했습니다.";

export const metadata = pageMetadata({ path, title, description });

const q = encodeURIComponent("부산 남구 우암동 198-3");

export default function Location() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.aerial}
      crumbName="입지환경"
      eyebrow="LOCATION · UAM-DONG"
      h1={<>해링턴마레 입지환경<br />교통·생활·교육·북항</>}
      lead="북항 재개발 권역과 맞닿은 우암동. 확인된 정보만 출처와 함께 적고, 직접 확인하는 방법을 안내합니다."
    >
      <section aria-labelledby="s-addr">
        <div className="wrap grid2">
          <div>
            <Head2 id="s-addr" eyebrow="ADDRESS" title="해링턴마레 위치" />
            <ul className="toc" aria-label="이 페이지 목차">
              <li><a href="#s-traffic">교통환경</a></li>
              <li><a href="#s-life">생활환경</a></li>
              <li><a href="#s-edu">교육환경</a></li>
              <li><a href="#s-bukhang">북항 재개발</a></li>
            </ul>
            <FactsTable caption="해링턴마레 위치 정보" rows={[["주소", ADDRESS], ["행정구역", "부산광역시 남구"], ["인접 권역", "북항 재개발 권역과 맞닿은 우암동"]]} />
            <Src keys={["richgo", "heraldLoc"]} />
            <div className="actions" style={{ marginTop: 18 }}>
              <a className="btn" href={`https://map.naver.com/p/search/${q}`} target="_blank" rel="noopener">네이버지도에서 보기</a>
              <a className="btn" style={{ background: "#fff", borderColor: "#cfd4d8" }} href={`https://map.kakao.com/?q=${q}`} target="_blank" rel="noopener">카카오맵에서 보기</a>
            </div>
          </div>
          <Photo img={IMAGES.aerial} caption="해링턴마레 조감도 · 주변 도로와 녹지 배치를 보여주는 참고용 CG입니다." />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-traffic">
        <div className="wrap">
          <Head2 id="s-traffic" eyebrow="TRAFFIC" title="해링턴마레 교통환경">
            보도에는 이동 시간이나 거리 수치가 나오지 않으므로, 이 페이지에도 숫자를 적지 않았습니다.
          </Head2>
          <div className="cards">
            <div className="card"><h3>부산역 방면</h3><p>보도에 따르면 단지에서 부산역 방면으로 이동할 수 있는 입지로 소개되었습니다.</p></div>
            <div className="card"><h3>서면 방면</h3><p>부산 도심인 서면 생활권으로의 이동이 함께 언급되었습니다.</p></div>
            <div className="card"><h3>경성대·부경대 방면</h3><p>남구 대학가인 경성대·부경대 생활권과도 연결되는 위치로 소개되었습니다.</p></div>
          </div>
          <Src keys={["heraldLoc"]} />
          <div className="callout">가까운 도시철도역과 버스 노선, 실제 통근 시간은 지도 앱에서 ‘부산 남구 우암동 198-3’을 출발지로 넣어 출퇴근 시간대 기준으로 확인하세요.</div>
        </div>
      </section>

      <section aria-labelledby="s-life">
        <div className="wrap">
          <Head2 id="s-life" eyebrow="LIFESTYLE" title="해링턴마레 생활환경" />
          <div className="cards">
            <div className="card"><h3>쇼핑·편의</h3><p>인근 생활편의시설로 커넥트현대 부산과 이마트가 보도에 소개되어 있습니다.</p></div>
            <div className="card"><h3>북항 수변 생활권</h3><p>북항 재개발 권역과 맞닿아 있어 수변 공간 조성에 따른 생활권 변화가 거론됩니다.</p></div>
            <div className="card"><h3>단지 내 커뮤니티</h3><p>트리플 브릿지와 스카이 커뮤니티 등 단지 내 특화 공간이 보도되었습니다.</p></div>
          </div>
          <Src keys={["heraldLoc", "heraldBridge"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-edu">
        <div className="wrap">
          <Head2 id="s-edu" eyebrow="EDUCATION" title="해링턴마레 교육환경">
            단지 주변 학교와 거리입니다. 거리는 부동산 정보 서비스 표기 기준의 대략값입니다.
          </Head2>
          <div className="table-wrap">
            <table>
              <caption>해링턴마레 주변 학교</caption>
              <thead><tr><th scope="col">학교</th><th scope="col">구분</th><th scope="col" className="num">거리(대략)</th></tr></thead>
              <tbody>
                <tr><th scope="row">성천초등학교</th><td>초등학교</td><td className="num">약 0.3km</td></tr>
                <tr><th scope="row">우암초등학교</th><td>초등학교</td><td className="num">약 0.5km</td></tr>
                <tr><th scope="row">대연중학교</th><td>중학교</td><td className="num">약 1.2km</td></tr>
              </tbody>
            </table>
          </div>
          <Src keys={["richgo", "schoolzone"]} />
          <div className="callout">실제 배정 학교는 거리만으로 정해지지 않습니다. 학구도안내서비스 또는 부산광역시남부교육지원청에서 반드시 확인하세요.</div>
        </div>
      </section>

      <section aria-labelledby="s-bukhang">
        <div className="wrap">
          <Head2 id="s-bukhang" eyebrow="BUKHANG REDEVELOPMENT" title="해링턴마레와 북항 재개발">
            우암동은 북항 재개발 권역과 맞닿아 있습니다. 아래는 공개된 진행 상황이며, 일정은 바뀔 수 있습니다.
          </Head2>
          <ul className="checklist">
            <li>북항 2단계 재개발 사업계획 용역은 중단됐다가 2025년 재개된 것으로 부산항만공사가 밝혔습니다.</li>
            <li>우암부두 임시주차장은 해양산업 클러스터 개발 사업을 위해 2025년 8월 31일 운영을 종료했습니다.</li>
            <li>해양수산부 신청사 부지가 북항으로 확정됐다는 보도가 있으며, 완공 목표는 2030년으로 알려졌습니다.</li>
          </ul>
          <Src keys={["bpa", "heraldLoc"]} />
          <div className="callout">재개발·교통 계획은 심의·예산 등에 따라 변경되거나 늦어질 수 있습니다. 이 사이트는 개발 완료나 개통을 보장하지 않습니다.</div>
        </div>
      </section>
    </PageShell>
  );
}
