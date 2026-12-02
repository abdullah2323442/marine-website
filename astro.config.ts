import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { siteUrl, basePath } from "./src/site.config";

const hidden = ["/styleguide/", "/offline/", "/404"];

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Custom domain (src/site.config.ts), or the GitHub Pages address set by the deploy workflow.
  site: siteUrl,
  base: basePath || "/",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "always" },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  integrations: [sitemap({ filter: (page) => !hidden.some((h) => page.includes(h)) })],
  image: { domains: ["images.unsplash.com"] },
  vite: { build: { assetsInlineLimit: 2048 } },
});
