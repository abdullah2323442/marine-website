/**
 * Generates public/img/coverage-dots.svg: a dot-matrix land map for the coverage section.
 * Run once after changing the region: `npm run map`. Output is committed, so builds need no map data.
 * Projection: equirectangular, 1 SVG unit = 1 degree.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { feature } from "topojson-client";

/** Region shown on the map (degrees). Keep in sync with MAP_VIEW in src/components/CoverageMap.astro. */
const VIEW = { west: 28, east: 128, south: -14, north: 40 };
const STEP = 0.9;

type Ring = [number, number][];
const topo = JSON.parse(readFileSync("node_modules/world-atlas/land-50m.json", "utf8"));
const land = feature(topo, topo.objects.land) as unknown as { features: { geometry: { type: string; coordinates: unknown } }[] };

const polygons: Ring[][] = [];
for (const f of land.features) {
  const g = f.geometry;
  if (g.type === "Polygon") polygons.push(g.coordinates as Ring[]);
  if (g.type === "MultiPolygon") for (const p of g.coordinates as Ring[][]) polygons.push(p);
}
// Pre-filter polygons that touch the view for speed.
const inView = polygons.filter((rings) =>
  rings[0]!.some(([x, y]) => x >= VIEW.west - 5 && x <= VIEW.east + 5 && y >= VIEW.south - 5 && y <= VIEW.north + 5),
);

const inRing = (x: number, y: number, ring: Ring): boolean => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]!;
    const [xj, yj] = ring[j]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const onLand = (x: number, y: number): boolean =>
  inView.some((rings) => inRing(x, y, rings[0]!) && !rings.slice(1).some((hole) => inRing(x, y, hole)));

let d = "";
let count = 0;
for (let lat = VIEW.north; lat >= VIEW.south; lat -= STEP) {
  for (let lng = VIEW.west; lng <= VIEW.east; lng += STEP) {
    if (onLand(lng, lat)) {
      d += `M${(lng - VIEW.west).toFixed(1)} ${(VIEW.north - lat).toFixed(1)}h0`;
      count++;
    }
  }
}
const w = VIEW.east - VIEW.west;
const h = VIEW.north - VIEW.south;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><path d="${d}" stroke="#000" stroke-width="0.42" stroke-linecap="round" fill="none"/></svg>\n`;
mkdirSync("public/img", { recursive: true });
writeFileSync("public/img/coverage-dots.svg", svg);
console.log(`coverage map: ${count} dots, ${(svg.length / 1024).toFixed(1)} KB`);
