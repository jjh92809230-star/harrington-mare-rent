import PageShell from "@/components/PageShell";
import Link from "next/link";
import { FactsTable, Head2, Src } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/qualification/";
const title = "해링턴마레 민간임대 자격조건 | 무주택·청약통장 확인사항";
const description =
  "해링턴마레 민간임대 신청 자격조건 안내. 민간임대주택 유형에 따라 달라지는 자격 기준, 무주택·소득·청약통장 확인 항목, 신청 전 준비할 서류와 확인 창구를 정리했습니다.";

export const metadata = pageMetadata({ path, title, description });

export default function Qualification() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.night}
      crumbName="자격조건"
      heading={"자격조건"}
      lead={"신청 전 확인할 기준"}
    >
      <section aria-labelledby="s-status">
        <div className="wrap">
          <Head2 id="s-status" title="해링턴마레 민간임대 신청 자격" />
          <FactsTable
            caption="해링턴마레 민간임대 자격 관련 확인 현황"
            rows={[
              ["임대 물량", "222세대(39타입 148 · 49타입 74), 2023 입주자모집공고 기재"],
              ["민간임대주택 유형", "공개 자료로 확인되지 않음 → 상담 시 공급 조건 확인"],
              ["청약홈 공고 조회", "공공지원민간임대 공고 목록에 해링턴마레 없음(2026.12.30 조회)"],
              ["무주택·소득 기준", "유형별로 다름 → 현재 모집 공고로 확인"],
              ["현재 모집 세대", "최신 모집 자료로 확인"],
            ]}
          />
          <Src keys={["existing", "applyhome"]} />
          <div className="callout">이 사이트는 확인되지 않은 자격 기준(소득 비율, 우선순위 등)을 임의로 적지 않습니다. 실제 신청 자격은 해당 모집의 공고문과 상담으로 확인하세요.</div>
        </div>
      </section>

      <section className="paper" aria-labelledby="s-type">
        <div className="wrap">
          <Head2 id="s-type" title="민간임대주택 유형에 따라 자격이 달라집니다">
            「민간임대주택에 관한 특별법」상 민간임대주택은 유형에 따라 공급 대상과 절차가 다릅니다.
          </Head2>
          <div className="cards">
            <div className="card"><h3>공공지원민간임대주택</h3><p>공공지원을 받아 공급되는 유형으로, 법령(시행규칙 별표)에 따라 무주택 여부와 소득 기준 등 공급 대상 요건이 정해집니다.</p></div>
            <div className="card"><h3>장기일반민간임대주택</h3><p>임대사업자가 등록해 장기간 임대하는 유형으로, 법 제42조에 따라 임대사업자가 정한 기준으로 공급합니다. 청약통장·무주택 요건이 있는지는 해당 모집 공고로 확인합니다.</p></div>
            <div className="card"><h3>공통 적용 기준</h3><p>등록 민간임대주택이라면 유형과 관계없이 임대료 증액 제한, 임대보증금 보증 가입 등 임차인 보호 기준이 적용됩니다.</p></div>
          </div>
          <p style={{ marginTop: 18 }}>유형별 임대기간과 자격 차이는 <Link href="/guide/private-rental-10-year/">10년 장기 민간임대 안내</Link>에서 자세히 볼 수 있습니다.</p>
          <Src keys={["law", "molitRent"]} />
        </div>
      </section>

      <section aria-labelledby="s-check">
        <div className="wrap">
          <Head2 id="s-check" title="해링턴마레 임대 신청 전 준비할 것">
            일반적으로 민간임대 상담·계약 때 확인하는 항목입니다. 실제 필요 서류는 모집 공고 기준을 따릅니다.
          </Head2>
          <ul className="checklist">
            <li>세대 구성원 전원의 주택 소유 여부(무주택 요건이 있는 경우)</li>
            <li>세대 소득 확인 서류(소득 기준이 있는 경우)</li>
            <li>신분증, 주민등록등본 등 기본 서류</li>
            <li>전세자금대출 이용 시 은행 사전 상담 결과</li>
            <li>희망 타입(39·49)과 입주 가능 시기</li>
          </ul>
          <p style={{ marginTop: 18 }}>
            해당 세대의 임대사업자 등록과 유형은 <a href="https://www.renthome.go.kr/" target="_blank" rel="noopener nofollow">렌트홈</a>에서 확인할 수 있습니다.
          </p>
          <Src keys={["renthome"]} />
        </div>
      </section>
    </PageShell>
  );
}
