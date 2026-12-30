import type { Metadata } from "next";
import { OG_IMAGE, SITE_NAME, SITE_URL, ADDRESS, PAGE_UPDATED, PHONE, IMAGES, BASE_PATH, PREVIEW_NOINDEX } from "./site";

type PageMeta = { path: string; title: string; description: string; index?: boolean };

export function pageMetadata({ path, title, description, index: wantIndex = true }: PageMeta): Metadata {
  const index = wantIndex && !PREVIEW_NOINDEX;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: true },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export type Crumb = { path: string; name: string };
export type QA = { q: string; a: string };

export function graphFor(opts: { path: string; title: string; description: string; crumbs?: Crumb[]; faq?: QA[] }) {
  const url = SITE_URL + opts.path;
  const graph: Record<string, unknown>[] = [
    { "@type": "WebSite", "@id": SITE_URL + "/#website", url: SITE_URL + "/", name: SITE_NAME, alternateName: ["해링턴마레 민간임대", "우암 해링턴마레 민간임대"], inLanguage: "ko-KR" },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: opts.title,
      description: opts.description,
      isPartOf: { "@id": SITE_URL + "/#website" },
      about: { "@id": SITE_URL + "/#complex" },
      primaryImageOfPage: { "@type": "ImageObject", url: SITE_URL + IMAGES.night.src.slice(BASE_PATH.length), width: IMAGES.night.width, height: IMAGES.night.height },
      publisher: { "@id": SITE_URL + "/#consultation-center" },
      dateModified: PAGE_UPDATED[opts.path],
      inLanguage: "ko-KR",
      ...(opts.crumbs ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
    },
    // 독립 상담 안내 운영자. 사업주체·시공사가 아님을 설명에 밝힌다.
    { "@type": "Organization", "@id": SITE_URL + "/#consultation-center", name: "해링턴마레 민간임대 상담센터", url: SITE_URL + "/", telephone: PHONE, description: "해링턴마레 민간임대 상담을 위한 독립 안내 운영자(사업주체의 공식 홈페이지 아님)" },
    {
      "@type": "ApartmentComplex",
      "@id": SITE_URL + "/#complex",
      name: "해링턴마레",
      alternateName: ["해링턴 마레", "우암 해링턴마레"],
      address: { "@type": "PostalAddress", addressCountry: "KR", addressRegion: "부산광역시", addressLocality: "남구", streetAddress: ADDRESS.replace("부산광역시 남구 ", "") },
      numberOfAccommodationUnits: 2205,
      image: SITE_URL + IMAGES.aerial.src.slice(BASE_PATH.length),
    },
  ];
  if (opts.crumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: opts.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + c.path })),
    });
  }
  if (opts.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": url + "#faq",
      mainEntity: opts.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
