"use client";
// 방문예약·관심고객 등록 양식. 기존 사이트와 같은 방식으로 입력값을 서버에 저장하지 않고
// 고객의 문자앱을 열어 담당자 번호(SMS_NO)로 직접 전송하게 한다.
// 문자 전송 여부는 웹에서 알 수 없으므로, 절대 '예약 완료'로 표시하지 않는다.
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { PHONE, PHONE_TEL, SMS_NO } from "@/lib/site";

type Mode = "register" | "visit";

export function smsLink(body: string, ua: string) {
  const scheme = /Android/i.test(ua) ? "smsto:" : "sms:";
  const sep = /iPhone|iPad|iPod/i.test(ua) ? "&" : "?";
  return `${scheme}${SMS_NO}${sep}body=${encodeURIComponent(body)}`;
}

function kstToday() {
  // 한국 시간 기준 오늘 날짜(YYYY-MM-DD)
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export default function LeadForm({ mode, idPrefix }: { mode: Mode; idPrefix?: string }) {
  const uid = useId();
  const id = idPrefix || uid;
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const visit = mode === "visit";

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = ev.currentTarget;
    if (!f.checkValidity()) {
      f.reportValidity();
      setError("입력하지 않은 항목이나 개인정보 수집·이용 동의를 확인해 주세요.");
      return;
    }
    setError(null);
    const d = new FormData(f);
    const lines = [
      visit ? "[해링턴마레 민간임대 방문예약 신청]" : "[해링턴마레 민간임대 관심고객 등록]",
      `고객명: ${d.get("name")}`,
      `연락처: ${d.get("phone")}`,
    ];
    if (visit) lines.push(`방문 희망일: ${d.get("date")}`, `방문 희망시간: ${d.get("time")}`);
    else lines.push(`문의: ${d.get("interest")}`);
    lines.push("개인정보 수집·이용 동의: 예", "접수경로: harringtonmare-rent.kr");
    const href = smsLink(lines.join("\n"), navigator.userAgent);
    setLink(href);
    window.location.href = href;
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate data-mode={mode} aria-describedby={`${id}-note`}>
      <label className="f">
        고객명
        <input type="text" name="name" autoComplete="name" required maxLength={40} placeholder="성함" />
      </label>
      <label className="f">
        연락처
        <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required pattern="[0-9\- ]{9,14}" placeholder="010-0000-0000" />
      </label>
      {visit ? (
        <>
          <label className="f">
            방문 희망일
            <input type="date" name="date" required min={kstToday()} />
          </label>
          <label className="f">
            방문 희망시간
            <select name="time" required defaultValue="">
              <option value="" disabled>시간 선택</option>
              <option>오전 10시~12시</option>
              <option>오후 1시~3시</option>
              <option>오후 3시~6시</option>
            </select>
          </label>
        </>
      ) : (
        <label className="f full">
          문의 항목
          <select name="interest" defaultValue="임대 조건 문의">
            <option value="임대 조건 문의">임대 조건 문의</option>
            <option value="타입·평면 문의">39·49타입 평면 문의</option>
            <option value="자격조건 문의">신청 자격 문의</option>
            <option value="입주 일정 문의">입주 일정 문의</option>
          </select>
        </label>
      )}
      <label className="consent full">
        <input type="checkbox" name="consent" required />
        <span>
          <b>[필수] 개인정보 수집·이용 동의</b> — 항목: 고객명·연락처{visit ? "·방문 희망일시" : "·문의 항목"} / 목적: 방문 상담 안내 / 보유: 상담 종료 후 지체 없이 파기.{" "}
          <Link href="/privacy/">전문 보기</Link>
        </span>
      </label>
      <button className="btn btn-primary full" type="submit">
        {visit ? "방문예약 신청하기" : "관심고객 등록하기"}
      </button>
      {error && (
        <p className="form-error full" role="alert">
          {error}
        </p>
      )}
      {link ? (
        <div className="form-status full" role="status">
          <p><b>아직 접수 전입니다.</b> 열린 문자앱에서 <b>전송</b>을 눌러야 신청이 접수됩니다. 방문 일정은 담당자 확인 후 확정됩니다.</p>
          <a className="sms-fallback" href={link}>문자앱이 열리지 않았다면 여기를 눌러주세요</a>
          <span className="form-alt">또는 전화 <a href={PHONE_TEL}>{PHONE}</a></span>
        </div>
      ) : (
        <p className="form-note full" id={`${id}-note`}>
          신청 버튼을 누르면 문자앱이 열리며, 문자를 직접 전송해야 접수됩니다. 입력 정보는 이 홈페이지에 저장되지 않습니다.
        </p>
      )}
    </form>
  );
}
