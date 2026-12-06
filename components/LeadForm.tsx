"use client";
// 관심고객 등록·방문예약 양식. 기존 사이트와 같은 방식으로, 입력값을 서버에 저장하지 않고
// 사용자의 문자앱을 열어 상담 번호로 직접 전송하게 한다(개인정보를 사이트가 보관하지 않음).
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { SMS_NO } from "@/lib/site";

type Mode = "register" | "visit";

export function smsLink(body: string, ua: string) {
  const scheme = /Android/i.test(ua) ? "smsto:" : "sms:";
  const sep = /iPhone|iPad|iPod/i.test(ua) ? "&" : "?";
  return `${scheme}${SMS_NO}${sep}body=${encodeURIComponent(body)}`;
}

export default function LeadForm({ mode }: { mode: Mode }) {
  const id = useId();
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = ev.currentTarget;
    if (!f.checkValidity()) {
      f.reportValidity();
      setError("필수 항목과 개인정보 수집·이용 동의를 확인해 주세요.");
      return;
    }
    setError(null);
    const d = new FormData(f);
    const lines = [
      mode === "visit" ? "[해링턴마레 민간임대 방문예약]" : "[해링턴마레 민간임대 관심고객 등록]",
      `이름: ${d.get("name")}`,
      `휴대폰: ${d.get("phone")}`,
    ];
    if (mode === "visit") lines.push(`희망일: ${d.get("date")}`, `희망시간: ${d.get("time")}`);
    lines.push(`문의: ${d.get("interest")}`, "접수: 해링턴마레 민간임대 안내 홈페이지");
    const href = smsLink(lines.join("\n"), navigator.userAgent);
    setLink(href);
    window.location.href = href;
  }

  const today = new Date().toISOString().slice(0, 10);
  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate data-mode={mode} aria-describedby={`${id}-note`}>
      <label className="f">
        이름
        <input type="text" name="name" autoComplete="name" required maxLength={40} />
      </label>
      <label className="f">
        휴대폰
        <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required pattern="[0-9\- ]{9,14}" placeholder="010-0000-0000" />
      </label>
      {mode === "visit" && (
        <>
          <label className="f">
            방문 희망일
            <input type="date" name="date" required min={today} />
          </label>
          <label className="f">
            방문 희망시간
            <select name="time" required defaultValue="">
              <option value="" disabled>선택</option>
              <option>오전(10~12시)</option>
              <option>오후(13~15시)</option>
              <option>오후(15~18시)</option>
            </select>
          </label>
        </>
      )}
      <label className="f full">
        문의 항목
        <select name="interest" defaultValue={mode === "visit" ? "방문 상담" : "임대 조건 문의"}>
          <option value="임대 조건 문의">임대 조건(보증금·기간) 문의</option>
          <option value="타입·면적 문의">39·49타입 면적·평면 문의</option>
          <option value="자격조건 문의">민간임대 자격조건 문의</option>
          <option value="전세대출 문의">전세대출 가능 여부 문의</option>
          <option value="입주 일정 문의">입주 일정 문의</option>
          <option value="방문 상담">방문 상담</option>
        </select>
      </label>
      <label className="consent full">
        <input type="checkbox" name="consent" required />
        <span>
          [필수] 개인정보 수집·이용에 동의합니다. 항목: 이름·휴대폰{mode === "visit" ? "·방문 희망일시" : ""}·문의 항목 / 목적: 상담 안내 / 보유: 상담 종료 시까지.{" "}
          <Link href="/privacy/">자세히 보기</Link>
        </span>
      </label>
      <button className="btn btn-primary full" type="submit">
        {mode === "visit" ? "문자로 방문예약 신청" : "문자로 관심고객 등록"}
      </button>
      {error && (
        <p className="form-error full" role="alert">
          {error}
        </p>
      )}
      <p className="form-note full" id={`${id}-note`}>
        버튼을 누르면 문자앱이 열립니다. 문자를 직접 전송해야 신청이 접수되며, 방문 일정은 상담 후 확정됩니다.
      </p>
      {link && (
        <a className="sms-fallback full" href={link}>
          문자앱이 열리지 않으면 여기를 눌러주세요
        </a>
      )}
    </form>
  );
}
