import Link from "next/link";
import type { ReactNode } from "react";
import { GUIDES, NAV, PHONE, PHONE_TEL, SOURCES, TALK_URL, SMS_NO, type Img, type SourceKey } from "@/lib/site";
import type { Crumb } from "@/lib/seo";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Logo() {
  // 기존 사이트와 같은 텍스트 로고(이미지 로고 없음)
  return (
    <Link className="brand" href="/" aria-label="해링턴마레 민간임대 안내 홈">
      <strong>HARRINGTON MARE</strong>
      <span>우암 해링턴마레 민간임대</span>
    </Link>
  );
}

export function Header({ current }: { current?: string }) {
  const links = NAV.map((n) => (
    <Link key={n.href} href={n.href} aria-current={current === n.href ? "page" : undefined}>
      {n.label}
    </Link>
  ));
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Logo />
        <nav className="menu" aria-label="주요 메뉴">{links}</nav>
        <a className="phone-pill" href={PHONE_TEL} aria-label={`대표번호 ${PHONE} 전화걸기`}>
          <span>대표번호</span> <b>{PHONE}</b>
        </a>
        <details className="mnav">
          <summary aria-label="메뉴 열기">
            <span aria-hidden="true">☰</span>
          </summary>
          <nav aria-label="모바일 메뉴">{links}</nav>
        </details>
      </div>
    </header>
  );
}

export const EYEBROW = "HARRINGTON MARE";

type HeroProps = {
  img: Img;
  /** 화면에 크게 보이는 짧은 제목 */
  heading: ReactNode;
  /** H1 위 작은 줄(검색 키워드 '해링턴마레'를 H1 안에 유지). 메인 페이지에서는 사용하지 않음 */
  kicker?: string;
  subtitle?: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  main?: boolean;
};

export function Hero({ img, heading, kicker = "해링턴마레", subtitle, lead, crumbs, main = false }: HeroProps) {
  return (
    <section className={"hero" + (main ? " hero-main" : " sub")} aria-labelledby="page-title">
      {/* 첫 화면 이미지는 우선 로드(fetchpriority=high), width/height 지정으로 레이아웃 이동 방지 */}
      <img className="bg" src={img.src} srcSet={img.srcSet} sizes="100vw" alt={img.alt} width={img.width} height={img.height} fetchPriority="high" decoding="async" />
      <div className="wrap hero-inner">
        {crumbs && (
          <ol className="crumb" aria-label="현재 위치">
            {crumbs.map((c, i) => (
              <li key={c.path} aria-current={i === crumbs.length - 1 ? "page" : undefined}>
                {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : c.name}
              </li>
            ))}
          </ol>
        )}
        <p className="eyebrow hero-eyebrow">{EYEBROW}</p>
        <h1 id="page-title">
          {!main && <span className="h1-kicker">{kicker}</span>}
          {heading}
        </h1>
        {subtitle && <p className="hero-sub">{subtitle}</p>}
        {lead && <p className="lead">{lead}</p>}
        <div className="actions hero-actions">
          <Link className="btn btn-primary" href="/reservation/#register">관심고객 등록</Link>
          <Link className="btn btn-gold-outline" href={main ? "#home-visit" : "/reservation/#visit"}>방문예약</Link>
          {main && <a className="btn btn-ghost" href={PHONE_TEL} aria-label={`대표번호 ${PHONE} 전화걸기`}>☎ {PHONE}</a>}
        </div>
      </div>
      <p className="wrap hero-note">※ 이미지는 참고용 CG(투시도·조감도)이며 실제와 다를 수 있습니다.</p>
    </section>
  );
}

export function Head2({ id, title, children }: { id: string; eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="head">
      <p className="eyebrow">{EYEBROW}</p>
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function FactsTable({ caption, rows }: { caption: string; rows: [string, ReactNode][] }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{caption}</caption>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Src({ keys }: { keys: SourceKey[] }) {
  return (
    <p className="src">
      출처:{" "}
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 && ", "}
          <a href={SOURCES[k].url} target="_blank" rel="noopener nofollow">
            {SOURCES[k].name}
          </a>
        </span>
      ))}
    </p>
  );
}

export function Photo({ img, caption }: { img: Img; caption: string }) {
  return (
    <figure className="photo">
      <img src={img.src} srcSet={img.srcSet} sizes={img.sizes} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function RelatedLinks({ exclude }: { exclude?: string }) {
  const items = NAV.filter((n) => n.href !== exclude);
  return (
    <nav className="related" aria-label="관련 안내">
      <p className="eyebrow">{EYEBROW}</p>
      <ul>
        {items.map((n) => (
          <li key={n.href}>
            <Link href={n.href}>해링턴마레 {n.label} →</Link>
          </li>
        ))}
        {GUIDES.filter((g) => g.href !== exclude).map((g) => (
          <li key={g.href}>
            <Link href={g.href}>{g.label} →</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Closing() {
  return (
    <section className="closing">
      <div className="wrap">
        <p className="eyebrow">{EYEBROW}</p>
        <h2>해링턴마레 민간임대 상담</h2>
        <p>모집 세대와 조건은 상담을 통해 최신 자료로 안내해 드립니다.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/reservation/#register">관심고객 등록</Link>
          <Link className="btn btn-gold-outline" href="/reservation/#visit">방문예약</Link>
          <a className="btn btn-ghost" href={PHONE_TEL} aria-label={`대표번호 ${PHONE} 전화걸기`}>☎ {PHONE}</a>
          <a className="btn btn-talk" href={TALK_URL} target="_blank" rel="noopener">네이버 톡톡 상담</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="foot-brand">HARRINGTON MARE · 해링턴마레 민간임대 안내</div>
            <ul className="foot-links">
              <li><Link href="/">홈</Link></li>
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
              {GUIDES.map((g) => (
                <li key={g.href}><Link href={g.href}>{g.label}</Link></li>
              ))}
              <li><Link href="/privacy/">개인정보 처리방침</Link></li>
            </ul>
          </div>
          <div className="foot-contact">
            <a href={PHONE_TEL}>대표번호 {PHONE}</a>
          </div>
        </div>
        <p>본 사이트는 해링턴마레 민간임대 상담을 위한 독립 안내 페이지이며 사업주체의 공식 홈페이지나 공식 공급 공고가 아닙니다. 세대수·면적·일정은 공개 자료를 기준으로 출처와 함께 적었고, 확인되지 않은 임대보증금·임대료·대출조건·시세는 게시하지 않습니다.</p>
        <p>현재 임대사업자, 모집 세대, 계약조건, 분양전환 여부는 사업주체의 최신 공식 자료와 계약서로 확인하세요. 이미지는 참고용 CG이며 실제 시공 내용과 다를 수 있습니다.</p>
        <p className="copy">© 2026 해링턴마레 민간임대 안내 · 상담 <a href={PHONE_TEL}>{PHONE}</a></p>
      </div>
    </footer>
  );
}

export function BottomBar() {
  return (
    <nav className="bottom-cta" aria-label="빠른 상담">
      <a href={PHONE_TEL} aria-label={`대표번호 ${PHONE} 전화상담`} title={`전화상담 ${PHONE}`}>
        <span className="ic" aria-hidden="true">☎</span> <span className="lbl">전화상담</span>
      </a>
      <a href={`sms:${SMS_NO}`} aria-label="문자상담" title="문자상담">
        <span className="ic" aria-hidden="true">✉</span> <span className="lbl">문자상담</span>
      </a>
      <a href={TALK_URL} target="_blank" rel="noopener" aria-label="네이버 톡톡 상담(새 창)" title="네이버 톡톡">
        <span className="ic" aria-hidden="true">N</span> <span className="lbl">네이버 톡톡</span>
      </a>
    </nav>
  );
}
