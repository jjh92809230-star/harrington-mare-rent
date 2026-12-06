// 원본 이미지(assets-src/)를 WebP로 변환해 public/images/에 저장한다.
// 원본은 기존 홈페이지에서 공개된 조감도·투시도이며, 기존 사이트 파일은 건드리지 않는다.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const jobs = [
  { src: "assets-src/harrington-mare-night-view.jpg", name: "harrington-mare-night-view", widths: [768, 1536] },
  { src: "assets-src/harrington-mare-exterior.jpg", name: "harrington-mare-exterior", widths: [750] },
  { src: "assets-src/harrington-mare-aerial.webp", name: "harrington-mare-aerial", widths: [768, 1200] },
];
mkdirSync("public/images", { recursive: true });
for (const j of jobs) {
  for (const w of j.widths) {
    const out = `public/images/${j.name}-${w}.webp`;
    const info = await sharp(j.src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
    console.log(out, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
}
// OG 이미지(1200x630, JPEG: 카카오톡·네이버 공유 호환)
const og = await sharp("assets-src/harrington-mare-night-view.jpg").resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80 }).toFile("public/og-harrington-mare.jpg");
console.log("public/og-harrington-mare.jpg", Math.round(og.size / 1024) + "KB");
