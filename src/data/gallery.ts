/**
 * Gallery data. Real photos come from gallery-src/ via `npm run gallery` (see scripts/gallery.ts).
 * Until any exist, temporary stock photos from src/data/stock.ts are shown.
 */
import generated from "./gallery.generated.json";
import { sampleGallery, unsplash } from "./stock";
import { galleryCategories } from "./company";

export interface GalleryPhoto {
  id: string;
  category: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Tiny blurred placeholder (data URI) shown while the photo loads. */
  blur?: string;
  avif?: string;
  webp: string;
  /** Large version for the lightbox. */
  full: string;
}

const local = generated as GalleryPhoto[];

const samples: GalleryPhoto[] = sampleGallery.map((s) => {
  const h = Math.round(960 / s.ratio);
  return {
    id: s.id,
    category: s.category,
    alt: s.caption,
    caption: s.caption,
    width: 960,
    height: h,
    webp: [480, 960, 1440].map((w) => `${unsplash(s.id, w, Math.round(w / s.ratio))} ${w}w`).join(", "),
    full: unsplash(s.id, 1800),
  };
});

export const usingSamples = local.length === 0;
export const gallery: GalleryPhoto[] = usingSamples ? samples : local;

/** Categories that actually have photos, with counts. */
export const categoriesInUse = galleryCategories
  .map((c) => ({ ...c, count: gallery.filter((g) => g.category === c.slug).length }))
  .filter((c) => c.count > 0);
