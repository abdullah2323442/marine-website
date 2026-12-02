/**
 * Runs after `astro build`. Templates use root links such as "/quote/". When the site is served
 * from a sub-folder (BASE_PATH, for example "/marine-website"), this prefixes those links in the
 * built files. It also points robots.txt at the published address. With a custom domain
 * BASE_PATH is empty and no links change.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, extname } from "node:path";

const base = (process.env["BASE_PATH"] ?? "").replace(/\/$/, "");
const siteUrl = (process.env["SITE_URL"] ?? "").replace(/\/$/, "");
const dist = "dist";

/** First path segment of every page and public file. */
const roots = [
  "_astro", "about", "careers", "contact", "cookies", "gallery", "icons", "img", "industries",
  "insights", "logos", "offline", "privacy", "projects", "quality-safety", "quote", "services",
  "styleguide", "terms", "favicon\\.svg", "manifest\\.webmanifest", "og-image\\.jpg",
  "sitemap-index\\.xml", "sw\\.js",
].join("|");

/** A root link starts after a quote, "(", "=", a space or a comma (srcset lists). */
const rootLink = new RegExp(`(?<=["'\`(=,\\s])/(?=(?:${roots})(?:[/?#"'\`)\\s,]|$))`, "g");
/** The home link "/", optionally with a query or fragment. */
const homeAttr = /(?<=\b(?:href|action)=")\/(?=["?#])/g;
const homeString = /(?<=["'`])\/(?=["'`]|\?source=)/g;

async function files(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)])));
  return nested.flat();
}

let changed = 0;
for (const file of await files(dist)) {
  const ext = extname(file);
  const name = file.replaceAll("\\", "/").slice(dist.length + 1);
  if (![".html", ".css", ".js", ".webmanifest", ".txt"].includes(ext)) continue;
  const before = await readFile(file, "utf8");
  let after = before;
  if (name === "robots.txt") {
    if (siteUrl) after = after.replace(/^Sitemap: .*$/m, `Sitemap: ${siteUrl}${base}/sitemap-index.xml`);
  } else if (base) {
    after = after.replace(rootLink, `${base}/`);
    if (ext === ".html") after = after.replace(homeAttr, `${base}/`);
    // Only these two files use a bare "/" as an address.
    if (name === "sw.js" || ext === ".webmanifest") after = after.replace(homeString, `${base}/`);
  }
  if (after !== before) {
    await writeFile(file, after);
    changed++;
  }
}
console.log(`apply-base: ${base || "(root)"}, ${changed} file(s) updated`);
