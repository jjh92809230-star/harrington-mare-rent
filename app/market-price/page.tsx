import PageShell from "@/components/PageShell";
import { Head2, Src } from "@/components/ui";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { IMAGES, SOURCES } from "@/lib/site";
import { loadMarket, type Band, type Deal } from "@/lib/market";

const path = "/market-price/";
const title = "해링턴마레 주변 아파트 매매·전세 실거래가 | 부산 남구 우암동";
const description =
  "해링턴마레 민간임대와 비교할 수 있는 부산 남구 우암동·감만동·문현동 아파트 매매·전세 실거래가를 국토교통부 실거래가 공개 자료로 정리합니다.";

const data = loadMarket();
// 실거래 데이터가 연동되기 전에는 검색 색인에서 제외(빈 페이지 색인 방지)
export const metadata = pageMetadata({ path, title, description, index: !!data });

const won = (v: number) => v.toLocaleString("ko-KR") + "만원";

function Summary({ caption, rows }: { caption: string; rows: Band[] }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">전용면적</th><th className="num" scope="col">거래</th><th className="num" scope="col">중위값</th><th className="num" scope="col">범위</th></tr></thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.band}><th scope="row">{s.band}</th><td className="num">{s.count}건</td><td className="num">{won(s.median)}</td><td className="num">{won(s.min)}~{won(s.max)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Deals({ caption, rows, label }: { caption: string; rows: Deal[]; label: string }) {
  return (
    <div className="table-wrap" style={{ marginTop: 24 }}>
      <table className="wide">
        <caption>{caption}</caption>
        <thead><tr><th scope="col">계약년월</th><th scope="col">법정동</th><th scope="col">단지</th><th className="num" scope="col">전용</th><th className="num" scope="col">층</th><th className="num" scope="col">{label}</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td>{r.ym}</td><td>{r.dong}</td><td>{r.apt}</td><td className="num">{r.area.toFixed(2)}㎡</td><td className="num">{r.floor}층</td><td className="num">{won(r.price)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MarketPrice() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.aerial}
      crumbName="실거래가"
      eyebrow="MARKET DATA"
      h1={<>해링턴마레 주변<br />아파트 매매·전세 실거래가</>}
      lead="국토교통부 실거래가 자료만 사용합니다. 확인되지 않은 시세는 게시하지 않습니다."
    >
      <section aria-labelledby="s-trade">
        <div className="wrap">
          <Head2 id="s-trade" eyebrow="TRADE" title="우암동 주변 아파트 매매 실거래가">
            부산 남구 우암·감만·문현동 아파트의 최근 매매 신고 거래입니다.
          </Head2>
          {data?.trade.length ? (
            <>
              <Summary caption={`전용면적 구간별 매매가 요약(${data.period})`} rows={data.tradeSummary} />
              <Deals caption="최근 매매 실거래(최신순)" rows={data.trade} label="거래금액" />
            </>
          ) : (
            <div className="callout">
              <b>실거래 데이터 연동 준비 중</b><br />
              국토교통부 아파트 매매 실거래가 자료를 연동하는 중입니다. 그동안은 <a href={SOURCES.rtMolit.url} target="_blank" rel="noopener nofollow">국토교통부 실거래가 공개시스템</a>에서 ‘부산광역시 남구 우암동·감만동·문현동’을 선택해 직접 조회할 수 있습니다.
            </div>
          )}
        </div>
      </section>

      <section className="paper" aria-labelledby="s-rent">
        <div className="wrap">
          <Head2 id="s-rent" eyebrow="JEONSE" title="우암동 주변 소형 아파트 전세 실거래가">
            해링턴마레 임대 타입(전용 37㎡·48㎡)과 비교할 수 있도록 전용 60㎡ 이하 전세 거래를 모읍니다.
          </Head2>
          {data?.rent.length ? (
            <>
              <Summary caption={`전용면적 구간별 전세 보증금 요약(${data.period})`} rows={data.rentSummary} />
              <Deals caption="최근 전세 실거래(최신순)" rows={data.rent} label="보증금" />
              <p className="note">자료 기준일 {data.fetched} · 월세가 0원인 전세 거래만 집계했습니다. 신고 지연·해제 거래는 반영 시점에 따라 달라질 수 있습니다.</p>
            </>
          ) : (
            <div className="callout">
              <b>전세 실거래 데이터 연동 준비 중</b><br />
              국토교통부 아파트 전월세 실거래가 자료를 연동하는 중입니다. 확인되지 않은 전세 시세는 게시하지 않습니다.
            </div>
          )}
          <p className="src">출처: 국토교통부 아파트 매매·전월세 실거래가 자료(공공데이터포털 API), <a href={SOURCES.rtMolit.url} target="_blank" rel="noopener nofollow">{SOURCES.rtMolit.name}</a></p>
        </div>
      </section>

      <section aria-labelledby="s-read">
        <div className="wrap">
          <Head2 id="s-read" eyebrow="HOW TO READ" title="실거래가를 해링턴마레 민간임대와 비교하는 법" />
          <ul className="checklist">
            <li>같은 전용면적대(37㎡·48㎡ 전후)끼리 비교하세요.</li>
            <li>준공 연도와 단지 규모가 다르면 같은 면적이어도 가격 차이가 큽니다.</li>
            <li>실거래가는 계약 시점 기준이므로 최근 거래일수록 현재 시세에 가깝습니다.</li>
            <li>민간임대는 임대료 증액 제한 등 일반 전세와 계약 구조가 다릅니다. <Link href="/deposit-loan/">보증금·대출 안내</Link>를 함께 보세요.</li>
          </ul>
          <Src keys={["rtMolit"]} />
        </div>
      </section>
    </PageShell>
  );
}
