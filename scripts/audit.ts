/**
 * Quality audit of the production build: `npm run build && npm run a11y`.
 *  1. Serves dist/ on a local port.
 *  2. axe-core (WCAG 2.0/2.1/2.2 A + AA rules) on every page at 390px and 1440px, light and dark theme.
 *  3. Lighthouse (mobile with throttling, and desktop) on key pages.
 *  4. Checks for horizontal overflow at 360px.
 * Uses the locally installed Chrome (set CHROME_PATH to override). Writes docs/audit-results.json.
 */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 4590;
const DIST = "dist";
const TYPES: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".json": "application/json", ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain" };

const PAGES = ["/", "/about/", "/services/", "/services/ship-repair/", "/industries/", "/projects/", "/projects/hull-steel-renewal-dry-dock/", "/gallery/", "/quality-safety/", "/insights/", "/insights/planning-a-dry-dock-period/", "/careers/", "/quote/", "/contact/", "/privacy/", "/styleguide/", "/offline/", "/404.html"];
const LH_PAGES = ["/", "/services/ship-repair/", "/quote/", "/gallery/"];

const server = createServer((req, res) => {
  let p = decodeURIComponent((req.url ?? "/").split("?")[0]!);
  let file = join(DIST, p);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) { res.writeHead(404, { "Content-Type": "text/html" }); res.end(readFileSync(join(DIST, "404.html"))); return; }
  res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Cache-Control": "max-age=3600" });
  res.end(readFileSync(file));
});
await new Promise<void>((r) => server.listen(PORT, r));
const base = `http://localhost:${PORT}`;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-first-run", "--disable-gpu"] });
const results: Record<string, unknown> = { date: new Date().toISOString(), axe: [] as unknown[], overflow: [] as unknown[], lighthouse: [] as unknown[] };
let violationsTotal = 0;

for (const path of PAGES) {
  for (const [w, h] of [[390, 844], [1440, 900]] as const) {
    for (const theme of ["light", "dark"] as const) {
      const page = await browser.newPage();
      await page.setViewport({ width: w, height: h, isMobile: w < 768, hasTouch: w < 768 });
      await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }, { name: "prefers-reduced-motion", value: "reduce" }]);
      await page.goto(base + path, { waitUntil: "networkidle2", timeout: 60000 }).catch(() => undefined);
      await page.evaluate(AXE);
      const r = (await page.evaluate(async () => {
        // @ts-expect-error axe is injected above
        const out = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } });
        return out.violations.map((v: { id: string; impact: string; help: string; nodes: { target: string[] }[] }) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 5).map((n) => n.target.join(" ")) }));
      })) as { id: string; impact: string; help: string; nodes: string[] }[];
      violationsTotal += r.length;
      (results.axe as unknown[]).push({ path, width: w, theme, violations: r });
      if (r.length) console.log(`axe ${path} ${w}px ${theme}: ${r.map((v) => `${v.id} (${v.nodes.length})`).join(", ")}`);
      await page.close();
    }
  }
  const p360 = await browser.newPage();
  await p360.setViewport({ width: 360, height: 780, isMobile: true, hasTouch: true });
  await p360.goto(base + path, { waitUntil: "networkidle2", timeout: 60000 }).catch(() => undefined);
  const sw = await p360.evaluate(() => document.documentElement.scrollWidth);
  (results.overflow as unknown[]).push({ path, scrollWidth: sw, ok: sw <= 360 });
  if (sw > 360) console.log(`overflow ${path}: scrollWidth ${sw}px at 360px`);
  await p360.close();
}
console.log(`axe: ${violationsTotal} violation group(s) across ${PAGES.length} pages x 4 variants`);

const port = Number(new URL(browser.wsEndpoint()).port);
for (const path of LH_PAGES) {
  for (const formFactor of ["mobile", "desktop"] as const) {
    const run = await lighthouse(base + path, { port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices", "seo"] }, formFactor === "desktop" ? desktopConfig : undefined);
    const lhr = run?.lhr;
    if (!lhr) continue;
    const score = (k: string): number => Math.round((lhr.categories[k]?.score ?? 0) * 100);
    const m = (id: string): string => lhr.audits[id]?.displayValue ?? "";
    const row = { path, formFactor, performance: score("performance"), accessibility: score("accessibility"), bestPractices: score("best-practices"), seo: score("seo"), lcp: m("largest-contentful-paint"), cls: m("cumulative-layout-shift"), tbt: m("total-blocking-time"), fcp: m("first-contentful-paint"),
      failing: Object.values(lhr.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative" && a.scoreDisplayMode !== "notApplicable" && a.scoreDisplayMode !== "manual").map((a) => a.id).slice(0, 15) };
    (results.lighthouse as unknown[]).push(row);
    console.log(`lighthouse ${formFactor.padEnd(7)} ${path.padEnd(26)} perf ${row.performance} a11y ${row.accessibility} bp ${row.bestPractices} seo ${row.seo} | LCP ${row.lcp} CLS ${row.cls} TBT ${row.tbt}`);
    if (row.failing.length) console.log(`   below 0.9: ${row.failing.join(", ")}`);
  }
}

writeFileSync("docs/audit-results.json", JSON.stringify(results, null, 2));
await browser.close();
server.close();
