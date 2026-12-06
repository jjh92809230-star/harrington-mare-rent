import PageShell from "@/components/PageShell";
import LeadForm from "@/components/LeadForm";
import { Head2 } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { IMAGES, PHONE, PHONE_TEL, TALK_URL } from "@/lib/site";

const path = "/reservation/";
const title = "해링턴마레 민간임대 방문예약·관심고객 등록 | 대표번호 1555-2567";
const description =
  "해링턴마레 민간임대 방문예약과 관심고객 등록. 이름·연락처·희망 일시를 남기면 모집 세대와 임대조건, 방문 일정을 안내해 드립니다. 대표번호 1555-2567, 네이버 톡톡 상담 가능.";

export const metadata = pageMetadata({ path, title, description });

export default function Reservation() {
  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      img={IMAGES.night}
      crumbName="방문예약·관심고객 등록"
      eyebrow="RESERVATION"
      h1={<>해링턴마레 민간임대<br />방문예약·관심고객 등록</>}
      lead={<>신청 후 상담을 거쳐 일정이 확정됩니다. 바로 통화하려면 <a href={PHONE_TEL} style={{ color: "var(--gold)" }}>{PHONE}</a>로 전화하세요.</>}
      showRegisterCta={false}
    >
      <section aria-labelledby="s-forms">
        <div className="wrap">
          <Head2 id="s-forms" eyebrow="APPLY" title="신청 방법 선택">
            관심고객 등록은 모집·조건 안내를, 방문예약은 상담 일정 예약을 위한 신청입니다. 신청은 확정이 아니며, 상담 후 확정됩니다.
          </Head2>
          <div className="two-forms">
            <div className="form-card" id="register">
              <p className="eyebrow">REGISTER</p>
              <h2>관심고객 등록</h2>
              <p>모집 세대·임대조건·입주 일정 안내를 받고 싶은 분</p>
              <LeadForm mode="register" />
            </div>
            <div className="form-card" id="visit">
              <p className="eyebrow">VISIT</p>
              <h2>방문예약</h2>
              <p>희망 일시를 정해 방문 상담을 받고 싶은 분</p>
              <LeadForm mode="visit" />
            </div>
          </div>
          <div className="actions" style={{ marginTop: 28 }}>
            <a className="btn" href={PHONE_TEL} aria-label={`대표번호 ${PHONE} 전화걸기`}>전화 상담 {PHONE}</a>
            <a className="btn btn-talk" href={TALK_URL} target="_blank" rel="noopener">네이버 톡톡 상담</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
