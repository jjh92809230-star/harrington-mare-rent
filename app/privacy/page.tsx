import { Header, JsonLd } from "@/components/ui";
import { graphFor, pageMetadata } from "@/lib/seo";
import { PHONE, SMS_NO } from "@/lib/site";

const path = "/privacy/";
const title = "개인정보 처리방침 | 해링턴마레 민간임대 안내";
const description = "해링턴마레 민간임대 안내 홈페이지의 관심고객 등록·방문예약 개인정보 수집·이용 안내입니다.";

export const metadata = pageMetadata({ path, title, description, index: false });

export default function Privacy() {
  return (
    <>
      <JsonLd data={graphFor({ path, title, description, crumbs: [{ path: "/", name: "홈" }, { path, name: "개인정보 처리방침" }] })} />
      <Header current={path} />
      <main id="main">
        <section>
          <div className="wrap" style={{ maxWidth: 820 }}>
            <p className="eyebrow">HARRINGTON MARE</p>
            <h1 style={{ fontSize: "clamp(26px,3vw,36px)", margin: "10px 0 24px" }}>해링턴마레 민간임대 개인정보 처리방침</h1>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>1. 수집 방법</h2>
            <p>관심고객 등록·방문예약 양식은 이용자의 휴대폰 문자앱을 열어, 이용자가 직접 상담 번호({SMS_NO})로 문자를 전송하는 방식입니다. 이 홈페이지는 입력값을 서버·데이터베이스에 저장하지 않으며, 문자를 전송하기 전에는 어떠한 정보도 수집되지 않습니다.</p>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>2. 수집 항목과 이용 목적</h2>
            <p>항목: 고객명, 연락처, (방문예약 시) 방문 희망일·희망시간, (관심고객 등록 시) 문의 항목<br />목적: 해링턴마레 민간임대 상담 안내 및 방문 일정 조율</p>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>3. 보유 및 이용 기간</h2>
            <p>상담 목적이 끝나면 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.</p>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>4. 제3자 제공 및 처리 위탁</h2>
            <p>수집한 개인정보를 제3자에게 제공하거나 처리를 위탁하지 않습니다.</p>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>5. 동의 거부 권리</h2>
            <p>개인정보 수집·이용에 동의하지 않을 수 있습니다. 이 경우 양식 신청은 할 수 없지만 전화({PHONE})나 네이버 톡톡으로 상담받을 수 있습니다.</p>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>6. 열람·정정·삭제 요청</h2>
            <p>전송한 정보의 열람·정정·삭제·처리정지는 대표번호 {PHONE}로 요청할 수 있으며, 지체 없이 조치합니다.</p>
            <h2 style={{ fontSize: 20, margin: "28px 0 8px" }}>7. 쿠키·방문 기록</h2>
            <p>이 홈페이지는 방문자 분석 도구나 광고 추적 쿠키를 사용하지 않습니다.</p>
            <p className="note">시행일: 2026년 12월 6일</p>
          </div>
        </section>
      </main>
    </>
  );
}
