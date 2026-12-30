// 사이트 전역 상수. 연락처는 기존 홈페이지(uam-harrington-mare-rent)에서 확인한 값과 동일하게 유지한다.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://harringtonmare-rent.kr").replace(/\/+$/, "");
export const BASE_PATH = process.env.PREVIEW_BASE_PATH || "";
// 임시 미리보기(GitHub Pages 등)는 검색 색인 금지 → 중복 콘텐츠 방지
export const PREVIEW_NOINDEX = process.env.PREVIEW_NOINDEX === "1";
export const asset = (p: string) => BASE_PATH + p;
export const SITE_NAME = "해링턴마레 민간임대 안내";
export const PHONE = "1555-2567";
export const PHONE_TEL = "tel:1555-2567";
export const SMS_NO = "01092809230";
export const TALK_URL = "https://talk.naver.com/profile/w0ftuge";
export const ADDRESS = "부산광역시 남구 우암동 198-3번지 일원";

// 페이지별 실제 내용 수정일. 사이트맵 lastmod와 JSON-LD dateModified에 쓴다.
// 빌드 날짜를 쓰면 내용이 그대로여도 매번 바뀌어 검색엔진이 lastmod를 신뢰하지 않으므로, 내용을 고친 페이지만 직접 갱신한다.
export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-30",
  "/overview/": "2026-12-30",
  "/location/": "2026-12-06",
  "/floor-plan/": "2026-12-06",
  "/qualification/": "2026-12-30",
  "/contract-process/": "2026-12-06",
  "/faq/": "2026-12-30",
  "/reservation/": "2026-12-06",
  "/privacy/": "2026-12-06",
  "/guide/private-rental-10-year/": "2026-12-30",
  "/guide/busan-small-apartment/": "2026-12-30",
};

export type Img = { src: string; srcSet: string; sizes: string; width: number; height: number; alt: string };

export const IMAGES = {
  night: {
    src: asset("/images/harrington-mare-night-view-1536.webp"),
    srcSet: [asset("/images/harrington-mare-night-view-768.webp") + " 768w", asset("/images/harrington-mare-night-view-1536.webp") + " 1536w"].join(", "),
    sizes: "100vw",
    width: 1536,
    height: 838,
    alt: "해링턴마레 단지와 부산 북항 일대 야경 투시도(참고용 CG)",
  },
  exterior: {
    src: asset("/images/harrington-mare-exterior-750.webp"),
    srcSet: [asset("/images/harrington-mare-exterior-750.webp") + " 750w"].join(", "),
    sizes: "(max-width: 960px) 100vw, 560px",
    width: 750,
    height: 500,
    alt: "해링턴마레 고층 동을 잇는 스카이 브릿지 외관 투시도(참고용 CG)",
  },
  aerial: {
    src: asset("/images/harrington-mare-aerial-1200.webp"),
    srcSet: [asset("/images/harrington-mare-aerial-768.webp") + " 768w", asset("/images/harrington-mare-aerial-1200.webp") + " 1200w"].join(", "),
    sizes: "(max-width: 960px) 100vw, 560px",
    width: 1200,
    height: 674,
    alt: "부산 남구 우암동 해링턴마레 17개 동 배치 조감도(참고용 CG)",
  },
} satisfies Record<string, Img>;

export const OG_IMAGE = { url: asset("/og-harrington-mare.jpg"), width: 1200, height: 630, alt: "우암 해링턴마레 민간임대 단지 투시도(참고용 CG)" };

export const NAV = [
  { href: "/overview/", label: "사업개요" },
  { href: "/location/", label: "입지환경" },
  { href: "/floor-plan/", label: "평면안내" },
  { href: "/qualification/", label: "자격조건" },
  { href: "/contract-process/", label: "계약·입주" },
  { href: "/faq/", label: "FAQ" },
  { href: "/reservation/", label: "방문예약" },
] as const;

// 현장명을 모르는 고객의 일반 검색어에 답하는 안내 글. 상단 메뉴(고정)에는 넣지 않고 하단·관련 링크로 연결한다.
export const GUIDES = [
  { href: "/guide/private-rental-10-year/", label: "10년 장기 민간임대 안내" },
  { href: "/guide/busan-small-apartment/", label: "부산 소형아파트 임대 안내" },
] as const;

// 출처: 페이지에 적는 모든 사실은 아래 출처 중 하나 이상과 연결한다.
export const SOURCES = {
  existing: { name: "기존 우암 해링턴마레 민간임대 안내 페이지(2023 입주자모집공고 기준 정리)", url: "https://uam-harrington-mare-rent.jjh92809230.chatgpt.site/" },
  richgo: { name: "리치고 단지 정보 · 우암동 해링턴 마레", url: "https://m.richgo.ai/realty/parcel/a9rGJdL" },
  heraldBridge: { name: "헤럴드경제 · 해링턴 마레 트리플 브릿지·스카이 커뮤니티 보도(2026.2.26)", url: "https://www.heraldk.com/article/2026022616583825711" },
  heraldLoc: { name: "헤럴드경제 · 해링턴 마레 입지·생활권 보도(2025.11.27)", url: "https://www.heraldk.com/article/2025112716452648189" },
  bpa: { name: "부산항만공사 · 북항 재개발 사업 안내", url: "https://www.busanpa.com/" },
  molitRent: { name: "국토교통부 · 민간임대주택법 민원사항(임대료 증액 기준)", url: "https://molit.go.kr/USR/policyTarget/dtl.jsp?idx=923" },
  mtRenthome: { name: "머니투데이 · 민간임대 렌트홈 보증 정보 열람 보도(2026.7.13)", url: "https://www.mt.co.kr/article/2026071310342991645" },
  law: { name: "국가법령정보센터 · 민간임대주택에 관한 특별법", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%AF%BC%EA%B0%84%EC%9E%84%EB%8C%80%EC%A3%BC%ED%83%9D%EC%97%90%EA%B4%80%ED%95%9C%ED%8A%B9%EB%B3%84%EB%B2%95" },
  leaseLaw: { name: "국가법령정보센터 · 주택임대차보호법", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A3%BC%ED%83%9D%EC%9E%84%EB%8C%80%EC%B0%A8%EB%B3%B4%ED%98%B8%EB%B2%95" },
  myhome: { name: "마이홈포털(공공임대·주거지원 안내)", url: "https://www.myhome.go.kr/" },
  applyhomeMare: { name: "청약홈 · 해링턴 마레 입주자모집공고(2023.11.16)", url: "https://www.applyhome.co.kr/ai/aia/selectAPTLttotPblancDetail.do?houseManageNo=2023000625&pblancNo=2023000625" },
  applyhome: { name: "청약홈(모집공고 조회)", url: "https://www.applyhome.co.kr/" },
  renthome: { name: "임대등록시스템 렌트홈", url: "https://www.renthome.go.kr/" },
  schoolzone: { name: "학구도안내서비스(학교 배정 확인)", url: "https://schoolzone.emac.kr/" },
} as const;

export type SourceKey = keyof typeof SOURCES;

export const pyeong = (m2: number) => (m2 / 3.305785).toFixed(2);
