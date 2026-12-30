// 사용법: 서버 실행 후 BASE=http://localhost:3100 node tests/run.mjs
// 검사: robots/sitemap 응답, JS 없이 본문 노출, SEO 메타·구조화 데이터, 모바일·PC 가로 넘침, 상담 링크, 폼, 내부 링크
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright"); // 전역 설치된 Playwright 사용(NODE_PATH)
import { mkdirSync } from "node:fs";

const BASE = (process.env.BASE || "http://localhost:3100").replace(/\/$/, "");
const BASE_PATH = new URL(BASE).pathname.replace(/\/$/, ""); // 하위 경로 배포(예: GitHub Pages) 지원
const rel = (p) => (BASE_PATH && p.startsWith(BASE_PATH) ? p.slice(BASE_PATH.length) || "/" : p);
const SHOTS = process.env.SHOTS || "tests/output";
mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail = "") => { results.push({ name, pass, detail }); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`); };

// 1) robots / sitemap
for (const [p, type, must] of [["/robots.txt", "text/plain", ["User-Agent: Yeti", "User-Agent: Googlebot", "User-Agent: Bingbot", "User-Agent: OAI-SearchBot", "User-Agent: ChatGPT-User", "User-Agent: PerplexityBot", "User-Agent: Claude-SearchBot", "Sitemap:"]], ["/sitemap.xml", "application/xml", ["<urlset", "<loc>"]]]) {
  const r = await fetch(BASE + p);
  const t = await r.text();
  ok(`${p} 200`, r.status === 200, String(r.status));
  ok(`${p} content-type ${type}`, (r.headers.get("content-type") || "").startsWith(type), r.headers.get("content-type"));
  ok(`${p} is not HTML`, !/<html/i.test(t));
  ok(`${p} contains required lines`, must.every((m) => t.includes(m)));
}
const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const sitemapUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => rel(new URL(m[1]).pathname));

const pages = [...new Set([...sitemapUrls, "/privacy/"])];
ok("sitemap has exactly 10 URLs", sitemapUrls.length === 10, sitemapUrls.join(" "));
ok("sitemap excludes removed pages", !sitemapUrls.some((u) => /market-price|deposit-loan/.test(u)));
const smHost = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).origin);
ok("sitemap uses one host", new Set(smHost).size === 1, [...new Set(smHost)].join(","));
for (const gone of ["/market-price/", "/deposit-loan/"]) {
  const r = await fetch(BASE + gone, { redirect: "manual" });
  ok(`removed page ${gone} → 404`, r.status === 404, String(r.status));
}
// X-Robots-Tag 색인 차단 여부(운영 도메인에서는 noindex가 없어야 함)
{
  const r = await fetch(BASE + "/");
  const xr = r.headers.get("x-robots-tag") || "";
  console.log("      x-robots-tag=" + (xr || "(none)") + " hsts=" + (r.headers.get("strict-transport-security") || "(none)"));
  if (process.env.EXPECT_INDEX === "1") ok("no X-Robots-Tag noindex", !/noindex/i.test(xr), xr);
}

// 404
const nf = await fetch(BASE + "/this-page-does-not-exist/");
const nfText = await nf.text();
ok("404 status for unknown page", nf.status === 404, String(nf.status));
ok("404 page is noindex", /<meta name="robots" content="noindex/.test(nfText));

// 소프트 404 방지(네이버 서치어드바이저 '소프트 404' 색인제외 대응, 2026-12-16):
// 네이버 Yeti UA로 받은 원본 HTML(JS 실행 전, 스크립트 포함)에 404 안내 문구가 없어야 하고, 본문 텍스트가 충분해야 한다.
{
  const YETI = "Mozilla/5.0 (compatible; Yeti/1.1; +https://naver.me/spd)";
  for (const p of pages) {
    const r = await fetch(BASE + p, { headers: { "user-agent": YETI }, redirect: "manual" });
    const raw = await r.text();
    const hits = ["찾을 수 없", "없는 페이지", "This page could not be found", "NEXT_NOT_FOUND"].filter((s) => raw.includes(s));
    const text = raw.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    ok(`[yeti] ${p} 200 + no 404 wording in raw HTML`, r.status === 200 && hits.length === 0, `${r.status} ${hits.join(",")}`);
    ok(`[yeti] ${p} visible text ≥ 1200 chars`, text.length >= 1200, String(text.length));
  }
}

const browser = await chromium.launch();

// 2) JS 비활성 상태 HTML 검사
const noJs = await browser.newContext({ javaScriptEnabled: false });
const internal = new Set();
for (const p of pages) {
  const page = await noJs.newPage();
  const resp = await page.goto(BASE + p);
  const info = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => { try { const j = JSON.parse(s.textContent); return (j["@graph"] || [j]).map((n) => n["@type"]); } catch { return ["INVALID"]; } });
    return {
      title: document.title,
      desc: q('meta[name="description"]')?.content || "",
      canonical: q('link[rel="canonical"]')?.href || "",
      robots: q('meta[name="robots"]')?.content || "",
      og: ["og:title", "og:description", "og:url", "og:image", "og:type"].every((k) => q(`meta[property="${k}"]`)),
      tw: !!q('meta[name="twitter:card"]'),
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
      h2: document.querySelectorAll("h2").length,
      text: document.querySelector("main")?.innerText.length || 0,
      noAlt: [...document.querySelectorAll("img")].filter((i) => !i.getAttribute("alt")).length,
      imgNoSize: [...document.querySelectorAll("img")].filter((i) => !i.getAttribute("width") || !i.getAttribute("height")).length,
      ld,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
    };
  });
  const indexable = !info.robots.includes("noindex");
  ok(`[${p}] 200`, resp.status() === 200);
  ok(`[${p}] single H1 with 해링턴마레 (no JS)`, info.h1.length === 1 && info.h1[0].includes("해링턴마레"), info.h1.join(" | "));
  ok(`[${p}] main text visible without JS`, info.text > 400, info.text + " chars");
  ok(`[${p}] title/description`, info.title.includes("해링턴마레") && info.desc.length >= 50 && info.desc.length <= 160, `${info.title.length}/${info.desc.length}`);
  ok(`[${p}] canonical`, info.canonical === new URL(p, process.env.SITE_URL || "https://harrington-mare-rent.vercel.app").href || info.canonical.endsWith(p), info.canonical);
  ok(`[${p}] OG + Twitter`, info.og && info.tw);
  ok(`[${p}] JSON-LD WebSite/WebPage${p !== "/" ? "/Breadcrumb" : ""}`, info.ld.includes("WebSite") && info.ld.includes("WebPage") && (p === "/" || info.ld.includes("BreadcrumbList")) && !info.ld.includes("INVALID"), info.ld.join(","));
  ok(`[${p}] all images have alt + size`, info.noAlt === 0 && info.imgNoSize === 0);
  if (p === "/" || p === "/faq/" || p.startsWith("/guide/")) ok(`[${p}] FAQPage JSON-LD`, info.ld.includes("FAQPage"));
  if (p === "/faq/") ok(`[${p}] FAQ ≥ 10`, (await page.locator(".faq details").count()) >= 10);
  console.log(`      robots=${info.robots} indexable=${indexable}`);
  if (process.env.EXPECT_INDEX === "1" && p !== "/privacy/") ok(`[${p}] indexable (no noindex)`, indexable, info.robots);
  if (process.env.EXPECT_CANONICAL) ok(`[${p}] canonical on ${process.env.EXPECT_CANONICAL}`, info.canonical === process.env.EXPECT_CANONICAL + p, info.canonical);
  ok(`[${p}] no links to removed pages`, !info.links.some((h) => /market-price|deposit-loan/.test(h)));
  for (const h of info.links) if (h.startsWith("/")) internal.add(rel(h.split("#")[0]));
  // 상담 링크
  if (p === "/") {
    ok("home: visit form rendered without JS", (await page.locator("#home-visit form button[type=submit]").textContent())?.includes("방문예약 신청하기"));
    ok("home: form fields 고객명/연락처/민간임대 타입/동의", (await page.locator('#home-visit form input[name="name"], #home-visit form input[name="phone"], #home-visit form select[name="unitType"], #home-visit form input[name="consent"]').count()) === 4);
    ok("home: title as specified", info.title === "해링턴마레 민간임대 | 우암 해링턴마레 임대아파트 방문예약", info.title);
    ok("tel:1555-2567 link", info.links.includes("tel:1555-2567"));
    ok("sms:01092809230 link", info.links.includes("sms:01092809230"));
    ok("네이버 톡톡 link", info.links.includes("https://talk.naver.com/profile/w0ftuge"));
  }
  await page.close();
}

// 3) 내부 링크
for (const h of internal) {
  const r = await fetch(BASE + h, { redirect: "manual" });
  ok(`link ${h}`, r.status === 200, String(r.status));
}
for (const asset of ["/images/harrington-mare-night-view-1536.webp", "/images/harrington-mare-night-view-768.webp", "/images/harrington-mare-exterior-750.webp", "/images/harrington-mare-aerial-1200.webp", "/images/harrington-mare-aerial-768.webp", "/og-harrington-mare.jpg", "/favicon.svg"]) {
  const r = await fetch(BASE + asset);
  ok(`asset ${asset}`, r.status === 200, r.headers.get("content-type"));
}

// 4) 레이아웃: 모바일·PC 가로 넘침, CLS, 하단 버튼
for (const [label, opts] of [["mobile", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" }], ["pc", { viewport: { width: 1440, height: 900 } }]]) {
  const ctx = await browser.newContext(opts);
  for (const p of pages) {
    const page = await ctx.newPage();
    await page.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); });
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, cls: window.__cls, bar: !!document.querySelector(".bottom-cta") && getComputedStyle(document.querySelector(".bottom-cta")).position === "fixed" }));
    ok(`[${label} ${p}] no horizontal overflow`, m.sw <= m.cw, `${m.sw}/${m.cw}`);
    ok(`[${label} ${p}] CLS < 0.1`, m.cls < 0.1, m.cls.toFixed(4));
    ok(`[${label} ${p}] fixed bottom bar`, m.bar);
    if (true) await page.screenshot({ path: `${SHOTS}/${label}${p === "/" ? "-home" : p.replace(/\//g, "-").replace(/-$/, "")}.png`, fullPage: label === "mobile" ? false : false });
    await page.close();
  }
  // 모바일 메뉴
  if (label === "mobile") {
    const page = await ctx.newPage();
    await page.goto(BASE + "/");
    await page.click(".mnav summary");
    ok("mobile menu opens", await page.locator(".mnav nav a").first().isVisible());
    await page.screenshot({ path: `${SHOTS}/mobile-menu.png` });
    await page.close();
  }
  // 폼
  const page = await ctx.newPage();
  await page.goto(BASE + "/reservation/");
  const reg = page.locator("#register form");
  await reg.locator("button[type=submit]").click();
  ok(`[${label}] form blocks submit without consent`, await reg.locator(".form-error").isVisible());
  await reg.locator('input[name="name"]').fill("홍길동");
  await reg.locator('input[name="phone"]').fill("010-1234-5678");
  await reg.locator('input[name="consent"]').check();
  page.on("pageerror", (e) => ok(`[${label}] no page error`, false, e.message));
  await reg.locator("button[type=submit]").click().catch(() => {});
  await page.waitForTimeout(500);
  const href = await reg.locator(".sms-fallback").getAttribute("href").catch(() => null);
  const expectedPrefix = label === "mobile" ? "sms:01092809230&body=" : "sms:01092809230?body=";
  ok(`[${label}] register form builds SMS link`, !!href && href.startsWith(expectedPrefix) && decodeURIComponent(href).includes("홍길동"), href?.slice(0, 40));
  const vis = page.locator("#visit form");
  await vis.locator('input[name="name"]').fill("홍길동");
  await vis.locator('input[name="phone"]').fill("01012345678");
  const d = "민간임대 타입: 49타입";
  await vis.locator('select[name="unitType"]').selectOption("49타입");
  await vis.locator('input[name="consent"]').check();
  await vis.locator("button[type=submit]").click().catch(() => {});
  await page.waitForTimeout(500);
  const vhref = await vis.locator(".sms-fallback").getAttribute("href").catch(() => null);
  ok(`[${label}] visit form builds SMS link with unit type`, !!vhref && decodeURIComponent(vhref).includes(d), vhref?.slice(0, 40));
  await ctx.close();
}

// 메인 페이지 방문예약 양식(모바일) + 상태 문구
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const f = page.locator("#home-visit form");
  const box = await f.boundingBox();
  ok("[home mobile] form directly after hero", box && box.y < 844 * 2.2, String(box?.y));
  await f.locator("button[type=submit]").click();
  ok("[home mobile] blocks submit without consent", await f.locator(".form-error").isVisible());
  await f.locator('input[name="name"]').fill("홍길동");
  await f.locator('input[name="phone"]').fill("010-1234-5678");
  const d = "민간임대 타입: 39타입";
  await f.locator('select[name="unitType"]').selectOption("39타입");
  await f.locator('input[name="consent"]').check();
  await f.locator("button[type=submit]").click().catch(() => {});
  await page.waitForTimeout(500);
  const st = (await f.locator(".form-status").textContent().catch(() => "")) || "";
  const href = await f.locator(".sms-fallback").getAttribute("href").catch(() => null);
  ok("[home mobile] SMS link to 01092809230 with unit type", !!href && href.startsWith("sms:01092809230&body=") && decodeURIComponent(href).includes(d) && decodeURIComponent(href).includes("고객명: 홍길동"));
  ok("[home mobile] status does not claim completion", st.includes("접수 전") && !st.includes("완료"), st.slice(0, 40));
  const fs = await f.locator('input[name="name"]').evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  ok("[home mobile] input font ≥ 16px (no iOS zoom)", fs >= 16, String(fs));
  await page.screenshot({ path: `${SHOTS}/mobile-home-form.png`, fullPage: false, clip: undefined });
  await f.scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${SHOTS}/mobile-home-form.png` });
  await ctx.close();
}
// PC 폭별 메뉴·대표번호 잘림 / 가로 스크롤
for (const w of [1024, 1180, 1280, 1366, 1440, 1920]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/overview/", { waitUntil: "networkidle" });
  const r = await page.evaluate(() => {
    const pill = document.querySelector(".phone-pill").getBoundingClientRect();
    const menu = document.querySelector(".menu");
    const vis = getComputedStyle(menu).display !== "none";
    const links = vis ? [...menu.querySelectorAll("a")].map((a) => a.getBoundingClientRect()) : [];
    const overlap = links.some((l) => l.right > pill.left - 4) ;
    return { pillOk: pill.left >= 0 && pill.right <= innerWidth && pill.width > 60, menuVis: vis, overlap, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, font: document.fonts.check('16px "Pretendard Variable"'), fam: getComputedStyle(document.body).fontFamily.split(",")[0] };
  });
  ok(`[pc ${w}] 대표번호 fully visible`, r.pillOk);
  ok(`[pc ${w}] menu not overlapping 대표번호`, !r.overlap, `menu ${r.menuVis ? "shown" : "collapsed"}`);
  ok(`[pc ${w}] no horizontal scroll`, r.sw <= r.cw, `${r.sw}/${r.cw}`);
  if (w === 1440) {
    await page.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 10000 }).catch(() => {});
    const loaded = await page.evaluate(() => [...document.fonts].some((f) => /Pretendard/.test(f.family) && f.status === "loaded"));
    ok("Korean web font (Pretendard) loaded", loaded, r.fam);
  }
  await ctx.close();
}

// Android SMS scheme
{
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/reservation/");
  const reg = page.locator("#register form");
  await reg.locator('input[name="name"]').fill("홍길동");
  await reg.locator('input[name="phone"]').fill("010-1234-5678");
  await reg.locator('input[name="consent"]').check();
  await reg.locator("button[type=submit]").click().catch(() => {});
  await page.waitForTimeout(500);
  const href = await reg.locator(".sms-fallback").getAttribute("href").catch(() => null);
  ok("[android] SMS link uses smsto:", !!href && href.startsWith("smsto:01092809230?body="), href?.slice(0, 30));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
if (failed.length) { console.log("FAILED:\n" + failed.map((f) => " - " + f.name + " " + f.detail).join("\n")); process.exit(1); }
