/**
 * Gallery pipeline (zero backend). Run with `npm run gallery` (also runs automatically before every build).
 *
 *   gallery-src/<category>/<photo>.jpg   ->  public/gallery/<id>-{480,960,1600}.{avif,webp}
 *   gallery-src/gallery.json             ->  captions, alt text and order you can edit
 *                                        ->  src/data/gallery.generated.json (used by the site)
 *
 * - Category = folder name (must match an entry in galleryCategories in src/data/company.ts).
 * - New photos are added to gallery.json with alt text guessed from the file name and "altReviewed": false;
 *   the script warns until someone writes a real description and sets it to true.
 * - Images are auto-rotated, resized, re-encoded and stripped of all metadata (including GPS).
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync, rmSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const SRC = "gallery-src";
const OUT = "public/gallery";
const MANIFEST = join(SRC, "gallery.json");
const GENERATED = "src/data/gallery.generated.json";
const WIDTHS = [480, 960, 1600];
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff", ".heic"]);

interface Meta {
  alt: string;
  caption: string;
  order: number;
  altReviewed: boolean;
}
interface Item {
  id: string;
  category: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  blur: string;
  avif: string;
  webp: string;
  full: string;
  order: number;
}

const humanize = (file: string): string => {
  const words = basename(file, extname(file)).replace(/^\d+[\s._-]*/, "").replace(/[_-]+/g, " ").trim();
  return words ? words[0]!.toUpperCase() + words.slice(1) : "Photo of our work";
};

mkdirSync(SRC, { recursive: true });
mkdirSync(OUT, { recursive: true });
const manifest: Record<string, Meta> = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};

const files: { key: string; path: string; category: string }[] = [];
for (const category of readdirSync(SRC)) {
  const dir = join(SRC, category);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir)) {
    if (EXT.has(extname(f).toLowerCase())) files.push({ key: `${category}/${f}`, path: join(dir, f), category });
  }
}

const items: Item[] = [];
const keep = new Set<string>();
let warnings = 0;

for (const [i, file] of files.entries()) {
  const meta: Meta = manifest[file.key] ?? { alt: humanize(file.key), caption: humanize(file.key), order: (i + 1) * 10, altReviewed: false };
  manifest[file.key] = meta;
  if (!meta.altReviewed) {
    warnings++;
    console.warn(`  ! alt text not reviewed: ${file.key} -> "${meta.alt}" (edit ${MANIFEST})`);
  }

  const buf = readFileSync(file.path);
  const id = createHash("sha1").update(buf).digest("hex").slice(0, 12);
  const base = sharp(buf, { failOn: "none" }).rotate(); // apply EXIF orientation, then metadata is dropped on output
  const { width = 1600, height = 1200 } = await base.clone().metadata().then(async (m) => {
    const o = m.orientation ?? 1;
    return o >= 5 ? { width: m.height, height: m.width } : { width: m.width, height: m.height };
  });

  const sizes = WIDTHS.filter((w) => w < width).concat(Math.min(width, WIDTHS[WIDTHS.length - 1]!));
  const unique = [...new Set(sizes)];
  for (const w of unique) {
    for (const fmt of ["avif", "webp"] as const) {
      const out = join(OUT, `${id}-${w}.${fmt}`);
      keep.add(basename(out));
      if (existsSync(out)) continue;
      const img = base.clone().resize({ width: w, withoutEnlargement: true });
      await (fmt === "avif" ? img.avif({ quality: 52, effort: 4 }) : img.webp({ quality: 74 })).toFile(out);
    }
  }
  const blurBuf = await base.clone().resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  const srcsetFor = (fmt: string): string => unique.map((w) => `/gallery/${id}-${w}.${fmt} ${w}w`).join(", ");
  const largest = unique[unique.length - 1]!;

  items.push({
    id,
    category: file.category,
    alt: meta.alt,
    caption: meta.caption,
    width,
    height,
    blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
    avif: srcsetFor("avif"),
    webp: srcsetFor("webp"),
    full: `/gallery/${id}-${largest}.webp`,
    order: meta.order,
  });
  process.stdout.write(`  ✓ ${file.key}\n`);
}

// Remove generated files for photos that were deleted from gallery-src.
for (const f of readdirSync(OUT)) if (!keep.has(f) && /\.(avif|webp)$/.test(f)) rmSync(join(OUT, f));
for (const key of Object.keys(manifest)) if (!files.some((f) => f.key === key)) delete manifest[key];

items.sort((a, b) => a.order - b.order);

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
writeFileSync(GENERATED, JSON.stringify(items, null, 2) + "\n");
console.log(`gallery: ${items.length} photo(s)${warnings ? `, ${warnings} need reviewed alt text` : ""}`);
