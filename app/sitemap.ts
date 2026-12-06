import type { MetadataRoute } from "next";
import { BUILD_DATE, SITE_URL } from "@/lib/site";
import { loadMarket } from "@/lib/market";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["/", 1],
    ["/overview/", 0.9],
    ["/location/", 0.9],
    ["/floor-plan/", 0.9],
    ["/qualification/", 0.8],
    ["/deposit-loan/", 0.8],
    ["/contract-process/", 0.8],
    ["/faq/", 0.8],
    ["/reservation/", 0.7],
  ];
  // 실거래 데이터가 없으면 noindex 페이지이므로 사이트맵에서 제외
  if (loadMarket()) paths.splice(4, 0, ["/market-price/", 0.8]);
  return paths.map(([p, priority]) => ({ url: SITE_URL + p, lastModified: BUILD_DATE, changeFrequency: "weekly", priority }));
}
