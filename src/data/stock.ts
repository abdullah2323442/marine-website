/**
 * Temporary stock photos (Unsplash licence: free for commercial use), served from Unsplash's CDN
 * (auto=format picks AVIF/WebP per browser). Replace with the client's own photos before launch;
 * the shot list is in docs/content-todo.md.
 */
export const unsplash = (id: string, width = 1600, height?: number): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}${height ? `&h=${height}` : ""}&q=70`;

export const srcset = (id: string, widths: number[], ratio?: number): string =>
  widths.map((w) => `${unsplash(id, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`).join(", ");

export const heroPhoto = { id: "1673896493356-6684ede37a7d", alt: "Container cranes along the quay at sunset" };
export const aboutPhoto = { id: "1591892232802-19d1bbd80f2b", alt: "Deck crew member in a lifejacket handling a mooring line" };
export const crewPhoto = { id: "1672911920959-d68517d7a293", alt: "Two workers on the deck of a large ship" };
export const safetyPhoto = { id: "1762787804984-51850abbd5d4", alt: "Orange lifeboats on the side of a ship" };
export const ctaPhoto = { id: "1758574697274-ebbbd08ec0d9", alt: "Welder working on a ship's hull in dry dock" };

/** Shown in the gallery only while gallery-src/ has no photos of the client's own. */
export const sampleGallery: { id: string; caption: string; category: string; ratio: number }[] = [
  { id: "1758574697274-ebbbd08ec0d9", caption: "Welding on the hull in dry dock", category: "repairs", ratio: 4 / 5 },
  { id: "1707064892275-a3088e8240be", caption: "Steel renewal in the workshop", category: "repairs", ratio: 3 / 2 },
  { id: "1763911660308-f38f2d54a466", caption: "Vessel in the graving dock", category: "dry-dock", ratio: 3 / 2 },
  { id: "1672911920959-d68517d7a293", caption: "Repair team on deck", category: "team", ratio: 4 / 5 },
  { id: "1660543228631-3f2341090afe", caption: "Engine room pipework", category: "engine-room", ratio: 3 / 2 },
  { id: "1685720543547-cc4873188c75", caption: "Engine control room", category: "engine-room", ratio: 3 / 2 },
  { id: "1746105562638-042665f401e3", caption: "Lifeboat inspection", category: "safety", ratio: 4 / 5 },
  { id: "1778426091732-8624d385739a", caption: "Afloat repairs at the yard", category: "dry-dock", ratio: 3 / 2 },
  { id: "1639013790891-77de149a4628", caption: "Hull survey before repairs", category: "repairs", ratio: 3 / 2 },
  { id: "1697982890437-767ca101582d", caption: "Vessel alongside for stores delivery", category: "supply", ratio: 3 / 2 },
  { id: "1747990929876-720eff2564f5", caption: "Hull preparation before painting", category: "dry-dock", ratio: 4 / 5 },
  { id: "1634638022845-1ab614a94128", caption: "Stores delivered for the port call", category: "supply", ratio: 3 / 2 },
];
