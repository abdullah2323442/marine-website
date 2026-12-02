/**
 * Builds /sw.js from src/sw/sw.ts: strips TypeScript and injects a build version and precache list.
 * A new version on each build makes browsers install the fresh worker and drop old caches.
 */
import type { APIRoute } from "astro";
import ts from "typescript";
import source from "../sw/sw.ts?raw";

const PRECACHE = ["/", "/offline/", "/quote/", "/contact/", "/services/", "/favicon.svg", "/manifest.webmanifest", "/icons/icon-192.png", "/img/coverage-dots.svg"];

export const GET: APIRoute = () => {
  const version = new Date().toISOString().replace(/\D/g, "").slice(0, 12);
  const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, removeComments: true } }).outputText;
  const body = `const __VERSION__ = ${JSON.stringify(version)};\nconst __PRECACHE__ = ${JSON.stringify(PRECACHE)};\n${js.replace(/^export \{\};?\s*$/m, "")}`;
  return new Response(body, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
};
