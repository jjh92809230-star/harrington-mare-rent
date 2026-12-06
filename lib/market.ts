import { readFileSync } from "node:fs";
import { join } from "node:path";

// scripts/fetch-molit.mjs가 국토교통부 실거래가 API로 생성하는 파일. 파일이 없으면 시세를 게시하지 않는다.
export type Deal = { ym: string; day?: string; dong: string; apt: string; area: number; floor: number; price: number; monthly?: number };
export type Band = { band: string; count: number; median: number; min: number; max: number };
export type MarketData = { fetched: string; period: string; trade: Deal[]; rent: Deal[]; tradeSummary: Band[]; rentSummary: Band[] };

export function loadMarket(): MarketData | null {
  try {
    const d = JSON.parse(readFileSync(join(process.cwd(), "data", "market.json"), "utf-8")) as MarketData;
    return d.trade?.length || d.rent?.length ? d : null;
  } catch {
    return null;
  }
}
