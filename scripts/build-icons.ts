/**
 * Generates PWA icons and the social share image from the placeholder Plimsoll logo.
 * Run with `npm run icons` after replacing the logo. Outputs are committed to /public.
 */
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const NAVY = "#0A1628";
const ORANGE = "#FF6B1A";
const mark = (size: number, pad: number): string => {
  const c = size / 2;
  const r = (size - pad * 2) * 0.31;
  const bar = (size - pad * 2) * 0.86;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" fill="${NAVY}"/>
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#fff" stroke-width="${size * 0.075}"/>
    <rect x="${c - bar / 2}" y="${c - size * 0.04}" width="${bar}" height="${size * 0.08}" fill="${ORANGE}"/>
  </svg>`;
};

mkdirSync("public/icons", { recursive: true });
const jobs: [string, number, number][] = [
  ["public/icons/icon-192.png", 192, 20],
  ["public/icons/icon-512.png", 512, 52],
  ["public/icons/maskable-512.png", 512, 110], // safe zone: content within the central 80%
  ["public/icons/apple-touch-icon.png", 180, 22],
];
for (const [out, size, pad] of jobs) await sharp(Buffer.from(mark(size, pad))).png().toFile(out);

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><radialGradient id="g" cx="80%" cy="20%" r="90%"><stop offset="0" stop-color="#1D3B66"/><stop offset="1" stop-color="#050B16"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g stroke="#9FB3C8" stroke-opacity=".12">${Array.from({ length: 19 }, (_, i) => `<line x1="${i * 64}" y1="0" x2="${i * 64}" y2="630"/>`).join("")}${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 64}" x2="1200" y2="${i * 64}"/>`).join("")}</g>
  <circle cx="140" cy="170" r="44" fill="none" stroke="#fff" stroke-width="10"/><rect x="76" y="164" width="128" height="12" fill="${ORANGE}"/>
  <text x="80" y="330" font-family="Georgia, serif" font-size="76" fill="#fff">[Company Name]</text>
  <text x="80" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#9FB3C8">Ship repair, technical services, spares and supply</text>
  <rect x="0" y="560" width="1200" height="70" fill="${ORANGE}"/>
  <text x="80" y="606" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#050B16">24/7 emergency support · We assure best service at all times</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 86 }).toFile("public/og-image.jpg");
console.log("icons and og-image written");
