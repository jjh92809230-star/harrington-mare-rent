// 국토교통부 아파트 매매·전월세 실거래가(공공데이터포털)를 받아 data/market.json을 만든다.
// 사용: MOLIT_API_KEY=발급키 node scripts/fetch-molit.mjs   (키는 공공데이터포털 '일반 인증키(Decoding)')
// 키가 없거나 API가 실패하면 파일을 만들지 않는다 → 실거래가 페이지는 '준비 중' + noindex 유지(허위 시세 방지).
import { writeFileSync, mkdirSync } from "node:fs";

const KEY = process.env.MOLIT_API_KEY;
if (!KEY) { console.error("MOLIT_API_KEY 없음: 실거래가 데이터를 생성하지 않습니다."); process.exit(0); }
const LAWD = "26290"; // 부산 남구
const DONGS = ["우암동", "감만동", "문현동"];
const MONTHS = Number(process.env.MONTHS || 6);
const EP = {
  trade: "https://apis.data.go.kr/1613000/RTMSDataSvcAptTrade/getRTMSDataSvcAptTrade",
  rent: "https://apis.data.go.kr/1613000/RTMSDataSvcAptRent/getRTMSDataSvcAptRent",
};
const tag = (xml, t) => (xml.match(new RegExp(`<${t}>([^<]*)</${t}>`)) || [])[1]?.trim() ?? "";
const num = (s) => Number(String(s).replace(/,/g, "")) || 0;

function months() {
  const out = []; const d = new Date();
  for (let i = 0; i < MONTHS; i++) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(`${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, "0")}`); }
  return out;
}

async function fetchAll(kind) {
  const rows = [];
  for (const ym of months()) {
    const url = `${EP[kind]}?serviceKey=${encodeURIComponent(KEY)}&LAWD_CD=${LAWD}&DEAL_YMD=${ym}&numOfRows=1000&pageNo=1`;
    const xml = await (await fetch(url)).text();
    const code = tag(xml, "resultCode");
    if (code && code !== "00" && code !== "000") throw new Error(`${kind} ${ym}: ${code} ${tag(xml, "resultMsg")}`);
    for (const it of xml.split("<item>").slice(1)) {
      const dong = tag(it, "umdNm");
      if (!DONGS.includes(dong)) continue;
      if (tag(it, "cdealType") === "O") continue; // 해제 거래 제외
      const area = num(tag(it, "excluUseAr"));
      const base = { ym: `${tag(it, "dealYear")}.${tag(it, "dealMonth").padStart(2, "0")}`, day: tag(it, "dealDay"), dong, apt: tag(it, "aptNm"), area, floor: num(tag(it, "floor")) };
      if (kind === "trade") rows.push({ ...base, price: num(tag(it, "dealAmount")) });
      else { const monthly = num(tag(it, "monthlyRent")); if (monthly === 0 && area <= 60) rows.push({ ...base, price: num(tag(it, "deposit")), monthly }); }
    }
  }
  return rows.sort((a, b) => (b.ym + b.day.padStart(2, "0")).localeCompare(a.ym + a.day.padStart(2, "0")));
}

function summary(rows) {
  const bands = [["40㎡ 미만", 0, 40], ["40~60㎡", 40, 60], ["60~85㎡", 60, 85], ["85㎡ 초과", 85, 1e9]];
  return bands.map(([band, lo, hi]) => {
    const v = rows.filter((r) => r.area >= lo && r.area < hi).map((r) => r.price).sort((a, b) => a - b);
    if (!v.length) return null;
    return { band, count: v.length, median: v[Math.floor(v.length / 2)], min: v[0], max: v[v.length - 1] };
  }).filter(Boolean);
}

let trade, rent;
try { trade = await fetchAll("trade"); rent = await fetchAll("rent"); }
catch (e) { console.error("실거래가 수집 실패(페이지는 준비 중 상태 유지):", e.message); process.exit(0); }
if (!trade.length && !rent.length) { console.error("수집된 거래 0건: 파일을 만들지 않습니다(키 승인·응답 확인 필요)."); process.exit(0); }
const m = months();
const data = {
  fetched: new Date().toISOString().slice(0, 10),
  period: `${m[m.length - 1].slice(0, 4)}.${m[m.length - 1].slice(4)}~${m[0].slice(0, 4)}.${m[0].slice(4)} 계약`,
  trade: trade.slice(0, 40), rent: rent.slice(0, 40),
  tradeSummary: summary(trade), rentSummary: summary(rent),
};
mkdirSync("data", { recursive: true });
writeFileSync("data/market.json", JSON.stringify(data, null, 1));
console.log(`data/market.json: 매매 ${trade.length}건, 전세 ${rent.length}건`);
