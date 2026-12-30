import type { MetadataRoute } from "next";
import { PAGE_UPDATED, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["/", 1],
    ["/overview/", 0.9],
    ["/location/", 0.9],
    ["/floor-plan/", 0.9],
    ["/qualification/", 0.8],
    ["/contract-process/", 0.8],
    ["/faq/", 0.8],
    ["/guide/private-rental-10-year/", 0.8],
    ["/guide/busan-small-apartment/", 0.8],
    ["/reservation/", 0.7],
  ];
  return paths.map(([p, priority]) => ({ url: SITE_URL + p, lastModified: PAGE_UPDATED[p], changeFrequency: "weekly", priority }));
}
