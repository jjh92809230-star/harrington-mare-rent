import Link from "next/link";
import PageShell from "@/components/PageShell";
import { FactsTable, Head2, Photo, Src } from "@/components/ui";
import { HOME_FAQ } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/";
const title = "해링턴마레 민간임대 | 우암 해링턴마레 39·49타입 임대 안내";
const description =
  "부산 남구 우암동 해링턴마레 민간임대 222세대(39타입 148·49타입 74) 안내. 사업개요, 입지, 평면·면적, 자격조건, 보증금·대출, 계약·입주 절차와 관심고객 등록·방문예약을 확인하세요.";

export const metadata = pageMetadata({ path, title, description });

const guides = [
  { href: "/overview/", t: "사업개요·단지 특장점", d: "2,205세대 대단지 규모, 시공사, 트리플 브릿지·스카이 커뮤니티 등 확인된 특화 설계를 정리했습니다." },
  { href: "/location/", t: "교통·생활·교육·북항", d: "북항 재개발 권역과 맞닿은 우암동의 교통·생활·교육 환경을 출처와 함께 안내합니다." },
  { href: "/floor-plan/", t: "타입별 평면·면적 분석", d: "전용 37㎡·48㎡의 평 환산, 세대 비중, 실사용 면적 비교와 평면 확인 체크리스트입니다." },
  { href: "/market-price/", t: "주변 매매·전세 실거래가", d: "국토교통부 실거래가 자료로 우암동 주변 아파트 거래를 정리하는 페이지입니다." },
  { href: "/qualification/", t: "민간임대 자격조건", d: "민간임대주택 유형별로 달라지는 신청 자격과 확인해야 할 서류를 안내합니다." },
  { href: "/deposit-loan/", t: "임대보증금·대출 안내", d: "임대보증금 보증, 임대료 증액 기준, 버팀목 전세자금대출 면적 기준을 정리했습니다." },
  { href: "/contract-process/", t: "계약·입주 절차", d: "상담부터 계약, 잔금, 전입신고까지 단계별로 확인할 내용을 안내합니다." },
  { href: "/faq/", t: "자주 묻는 질문 13가지", d: "위치, 세대수, 면적, 입주 시기, 자격, 대출, 방문예약에 관한 질문을 모았습니다." },
];

export default function Home() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.night}
      eyebrow="HARRINGTON MARE · PRIVATE RENTAL"
      h1={<>해링턴마레 민간임대<br />우암 해링턴마레 39·49타입</>}
      lead="2,205세대 대단지 해링턴마레의 단지 내 임대 222세대. 계약 전에 꼭 확인할 사업개요·입지·면적·자격·보증금 정보를 출처와 함께 정리했습니다."
      chips={["부산 남구 우암동", "임대 222세대", "39타입 148 · 49타입 74", "2026년 12월 입주 예정"]}
      faq={HOME_FAQ}
    >
      <section aria-labelledby="s-facts">
        <div className="wrap grid2">
          <div>
            <Head2 id="s-facts" eyebrow="OVERVIEW" title="해링턴마레 민간임대 한눈에 보기">
              전체 2,205세대 가운데 임대 222세대에 관한 핵심 정보만 출처와 함께 모았습니다.
            </Head2>
            <FactsTable
              caption="해링턴마레 단지·임대 기본 정보"
              rows={[
                ["단지명", "해링턴마레(해링턴 마레)"],
                ["위치", "부산광역시 남구 우암동 198-3번지 일원"],
                ["전체 규모", "2,205세대 · 17개 동 · 지하 5층~지상 최고 36층"],
                ["시공", "효성중공업 · 진흥기업"],
                ["단지 내 임대", "222세대(2023 입주자모집공고 기재 물량)"],
                ["타입", "39타입 148세대(전용 37㎡) · 49타입 74세대(전용 48㎡)"],
                ["입주 예정", "2026년 12월(최신 공지 확인 필요)"],
              ]}
            />
            <Src keys={["existing", "richgo"]} />
            <p><Link href="/overview/">해링턴마레 사업개요 자세히 보기 →</Link></p>
          </div>
          <Photo img={IMAGES.exterior} caption="해링턴마레 외관 투시도 · 동과 동을 잇는 브릿지 구조가 보입니다. 참고용 CG로 실제와 다를 수 있습니다." />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-guide">
        <div className="wrap">
          <Head2 id="s-guide" eyebrow="GUIDE" title="우암 해링턴마레 민간임대 계약 전 확인 가이드">
            사업개요부터 계약·입주 절차까지 주제별로 나눠 정리했습니다.
          </Head2>
          <div className="cards">
            {guides.map((g) => (
              <Link className="card" key={g.href} href={g.href}>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
                <span className="more">자세히 보기 →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="s-why">
        <div className="wrap grid2">
          <Photo img={IMAGES.aerial} caption="해링턴마레 단지 배치 조감도 · 참고용 CG로 실제 동 배치와 다를 수 있습니다." />
          <div>
            <Head2 id="s-why" eyebrow="POINT" title="해링턴마레 임대를 검토할 때 보는 3가지" />
            <h3>대단지 안의 소형 임대 세대</h3>
            <p>2,205세대 단지 안에 전용 37㎡·48㎡ 임대 세대 222세대가 함께 공급됩니다. 단지 규모와 커뮤니티를 함께 누리는 구조입니다.</p>
            <h3>북항 재개발 권역과 맞닿은 입지</h3>
            <p>우암동은 북항 재개발 권역과 맞닿아 있으며, 부산역·서면 방면 이동과 생활 편의시설이 보도로 소개되어 있습니다.</p>
            <h3>등록 민간임대의 임차인 보호 기준</h3>
            <p>등록 민간임대주택이라면 임대료 증액 5% 상한과 임대보증금 보증 가입 의무가 적용됩니다. 계약 전 등록 여부를 꼭 확인하세요.</p>
            <Src keys={["heraldLoc", "molitRent"]} />
          </div>
        </div>
      </section>

      <section aria-labelledby="s-faq" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <Head2 id="s-faq" eyebrow="FAQ" title="해링턴마레 민간임대 자주 묻는 질문" />
          <div className="faq">
            {HOME_FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link href="/faq/">해링턴마레 FAQ 전체 보기 →</Link></p>
        </div>
      </section>
    </PageShell>
  );
}
