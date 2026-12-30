import Link from "next/link";
import PageShell from "@/components/PageShell";
import { FactsTable, Head2, Photo, Src, JsonLd } from "@/components/ui";
import { HOME_FAQ } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { IMAGES, PHONE, PHONE_TEL, SITE_URL } from "@/lib/site";
import LeadForm from "@/components/LeadForm";

const path = "/";
const title = "해링턴마레 민간임대 | 우암 해링턴마레 임대아파트 방문예약";
const description =
  "부산 남구 우암동 해링턴마레 민간임대 39·49타입 평면과 신청 자격, 계약 절차를 확인하고 방문 상담을 예약하세요. 대표번호 1555-2567 · 매일 09:00~21:00.";

export const metadata = pageMetadata({ path, title, description });

const guides = [
  { href: "/overview/", t: "사업개요", d: "2,205세대 · 17개 동 · 최고 36층, 트리플 브릿지와 스카이 커뮤니티" },
  { href: "/location/", t: "입지환경", d: "북항과 맞닿은 우암동, 교통·생활·교육 환경" },
  { href: "/floor-plan/", t: "평면안내", d: "39타입 전용 37㎡ · 49타입 전용 48㎡" },
  { href: "/qualification/", t: "자격조건", d: "신청 전에 확인할 기준과 준비 서류" },
  { href: "/contract-process/", t: "계약·입주", d: "상담부터 계약, 입주, 전입신고까지" },
  { href: "/faq/", t: "자주 묻는 질문", d: "위치, 세대수, 면적, 입주 시기, 방문예약" },
];

export default function Home() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.night}
      heading={<><span className="h1-line">해링턴마레</span><span className="h1-line">민간임대</span></>}
      subtitle={"부산 북항의 새로운 프리미엄"}
      lead={"2,205세대 대단지 · 임대주택 222세대"}
      faq={HOME_FAQ}
    >
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": SITE_URL + "/#consultation",
        name: "해링턴마레 민간임대 입주 상담",
        mainEntityOfPage: { "@id": SITE_URL + "/#webpage" },
        url: SITE_URL + "/reservation/#visit",
        provider: { "@id": SITE_URL + "/#consultation-center" },
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "09:00", closes: "21:00",
        },
      }} />
      <section className="home-visit" id="home-visit" aria-labelledby="s-visit">
        <div className="wrap home-visit-grid">
          <div className="home-visit-copy">
            <p className="eyebrow">HARRINGTON MARE</p>
            <h2 id="s-visit">방문예약 신청</h2>
            <p>고객명과 연락처를 입력하고 희망 타입을 선택해 주시면 담당자가 확인 후 연락드립니다.</p>
            <ul className="home-visit-points">
              <li>대표번호 <a href={PHONE_TEL}>{PHONE}</a></li>
              <li>전화 상담 매일 09:00~21:00 (주말 포함)</li>
              <li>문자로 접수 · 일정은 담당자 확인 후 확정</li>
              <li><Link href="/reservation/#register">관심고객 등록하기</Link></li>
            </ul>
          </div>
          <div className="form-card home-form-card">
            <LeadForm mode="visit" idPrefix="home-visit" />
          </div>
        </div>
      </section>

      <section aria-labelledby="s-facts">
        <div className="wrap grid2">
          <div>
            <Head2 id="s-facts" title="해링턴마레 민간임대 개요" />
            <p className="intro-text">
              해링턴마레는 부산광역시 남구 우암동 198-3번지 일원에 조성되는 2,205세대·17개 동 규모의 대단지로,
              효성중공업과 진흥기업이 시공합니다. 이 가운데 민간임대 물량은 2023년 입주자모집공고 기준 222세대이며,
              39타입(전용 37㎡) 148세대와 49타입(전용 48㎡) 74세대로 구성됩니다. 입주 예정 시기는 2026년 12월로
              안내되어 있으나 최신 공지로 다시 확인해야 합니다. 임대보증금·월 임대료 등 임대조건은 공식 자료로 확인된
              내용만 상담 시 안내합니다.
            </p>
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
            <Src keys={["applyhomeMare", "existing", "richgo"]} />
            <p><Link href="/overview/">해링턴마레 사업개요 자세히 보기 →</Link></p>
          </div>
          <Photo img={{ ...IMAGES.night, sizes: "(max-width: 960px) 100vw, 560px" }} caption="해링턴마레와 북항 일대 야경 투시도 · 참고용 CG로 실제와 다를 수 있습니다." />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-guide">
        <div className="wrap">
          <Head2 id="s-guide" title="우암 해링턴마레 안내" />
          <div className="cards">
            {guides.map((g) => (
              <Link className="card" key={g.href} href={g.href}>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
                <span className="more">VIEW →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="showcase" aria-labelledby="s-aerial">
        <div className="wrap">
          <Head2 id="s-aerial" title="해링턴마레 단지 조감도" />
        </div>
        <figure className="showcase-fig">
          <img src={IMAGES.aerial.src} srcSet={IMAGES.aerial.srcSet} sizes="100vw" alt={IMAGES.aerial.alt} width={IMAGES.aerial.width} height={IMAGES.aerial.height} loading="lazy" decoding="async" />
          <figcaption className="wrap">17개 동 · 지하 5층~지상 최고 36층 · 2,205세대 — 참고용 CG로 실제와 다를 수 있습니다.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="s-why">
        <div className="wrap grid2">
          <Photo img={IMAGES.exterior} caption="해링턴마레 외관 투시도 · 참고용 CG로 실제와 다를 수 있습니다." />
          <div>
            <Head2 id="s-why" title="해링턴마레 민간임대의 가치" />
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
          <Head2 id="s-faq" title="자주 묻는 질문" />
          <div className="faq">
            {HOME_FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link href="/faq/">해링턴마레 FAQ 전체 보기 →</Link></p>
          <p>임대 제도부터 알아보려면 <Link href="/guide/private-rental-10-year/">10년 장기 민간임대 안내</Link>와 <Link href="/guide/busan-small-apartment/">부산 소형아파트 임대 안내</Link>를 참고하세요.</p>
        </div>
      </section>
    </PageShell>
  );
}
