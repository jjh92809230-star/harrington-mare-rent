import PageShell from "@/components/PageShell";
import { Head2, Src } from "@/components/ui";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/site";

const path = "/contract-process/";
const title = "해링턴마레 민간임대 계약·입주 절차 | 상담부터 전입신고까지";
const description =
  "해링턴마레 민간임대 계약·입주 절차를 단계별로 안내합니다. 상담·방문예약, 임대조건과 등록 여부 확인, 계약, 잔금·입주, 전입신고·확정일자까지 확인할 내용을 정리했습니다.";

export const metadata = pageMetadata({ path, title, description });

export default function ContractProcess() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.night}
      crumbName="계약·입주"
      eyebrow="CONTRACT · MOVE-IN"
      h1={<>해링턴마레 민간임대<br />계약·입주 절차</>}
      lead="일반적인 민간임대 계약 흐름입니다. 실제 일정과 서류는 사업주체의 공급 조건과 계약서를 따릅니다."
    >
      <section aria-labelledby="s-steps">
        <div className="wrap">
          <Head2 id="s-steps" eyebrow="STEP BY STEP" title="해링턴마레 임대 계약·입주 6단계" />
          <ol className="steps">
            <li><strong>상담·관심고객 등록</strong>전화, 문자, 네이버 톡톡 또는 <Link href="/reservation/#register">관심고객 등록</Link>으로 모집 세대와 임대조건을 문의합니다.</li>
            <li><strong>방문예약·현장 확인</strong><Link href="/reservation/#visit">방문예약</Link> 후 상담 일정을 확정하고, 단지 위치와 주변 환경을 확인합니다.</li>
            <li><strong>임대조건·등록 여부 확인</strong>보증금·임대료·계약기간, 임대사업자 등록과 유형, 임대보증금 보증 가입 여부를 확인합니다.</li>
            <li><strong>대출 사전 상담</strong>전세자금대출을 이용한다면 계약 전에 은행에서 취급 여부와 필요 서류를 확인합니다.</li>
            <li><strong>계약 체결</strong>민간임대주택 표준임대차계약서로 계약하고 계약금을 납부합니다. 계약서의 전용면적·동호수·특약을 꼼꼼히 확인하세요.</li>
            <li><strong>잔금·입주·전입신고</strong>정해진 입주 기간에 잔금을 내고 입주한 뒤, 전입신고와 확정일자 등 임차인 권리 확보 절차를 진행합니다.</li>
          </ol>
          <p className="note">입주 예정 시기는 2026년 12월로 표기되어 있습니다. 정확한 입주지정 기간은 사업주체의 최신 공지를 확인하세요.</p>
          <Src keys={["existing", "law"]} />
        </div>
      </section>

      <section className="paper" aria-labelledby="s-check">
        <div className="wrap">
          <Head2 id="s-check" eyebrow="CHECKLIST" title="해링턴마레 임대 계약 전 확인할 6가지" />
          <ul className="checklist">
            <li>임대사업자 등록 여부와 민간임대주택 유형(렌트홈 조회)</li>
            <li>민간임대주택 표준임대차계약서 사용 여부</li>
            <li>임대보증금 보증 가입 여부와 보증서 사본</li>
            <li>임대보증금·월 임대료와 증액 기준</li>
            <li>계약기간, 갱신 조건, 분양전환 해당 여부</li>
            <li>관리비 구성과 예상 금액(관리주체 확인)</li>
          </ul>
          <Src keys={["renthome", "molitRent"]} />
        </div>
      </section>
    </PageShell>
  );
}
