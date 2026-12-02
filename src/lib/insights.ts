/** Insights articles: Markdown files in src/content/insights/. File name = URL slug. */
import type { MarkdownInstance } from "astro";

export interface InsightFrontmatter {
  title: string;
  description: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
}

export interface Insight {
  slug: string;
  data: Omit<InsightFrontmatter, "date"> & { date: Date };
  readingMinutes: number;
  Content: MarkdownInstance<InsightFrontmatter>["Content"];
}

const files = import.meta.glob<MarkdownInstance<InsightFrontmatter>>("../content/insights/*.md", { eager: true });

export const insights: Insight[] = Object.entries(files)
  .map(([path, mod]) => {
    const words = mod.rawContent().split(/\s+/).length;
    return {
      slug: path.split("/").pop()!.replace(/\.md$/, ""),
      data: { ...mod.frontmatter, date: new Date(mod.frontmatter.date) },
      readingMinutes: Math.max(1, Math.round(words / 220)),
      Content: mod.Content,
    };
  })
  .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const formatDate = (d: Date): string => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
