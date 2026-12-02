/**
 * App shell behaviour: header on scroll, Services mega-menu, More bottom sheet, theme,
 * WhatsApp button, install prompt, back-to-top, service worker and offline notice.
 */
import { toast } from "./toast";

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Header: solid after scroll; mobile app bar hides on scroll down ---------- */
const header = document.querySelector<HTMLElement>("[data-header]");
const fab = document.querySelector<HTMLElement>("[data-fab]");
let lastY = window.scrollY;
let ticking = false;
const onScroll = (): void => {
  const y = window.scrollY;
  header?.classList.toggle("is-solid", y > 12);
  const goingDown = y > lastY + 4;
  const goingUp = y < lastY - 4;
  if (header && !document.body.classList.contains("sheet-open")) {
    if (goingDown && y > 140) header.classList.add("is-hidden");
    else if (goingUp || y < 140) header.classList.remove("is-hidden");
  }
  fab?.classList.toggle("is-compact", y > 300);
  lastY = y;
  ticking = false;
};
window.addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* ---------- Closing section: it has its own WhatsApp action, so floating extras step aside ---------- */
const closing = document.querySelector("[data-closing]");
const footer = document.querySelector("footer");
if (closing && footer && "IntersectionObserver" in window) {
  const visible = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      document.body.classList.toggle("at-closing", visible.size > 0);
    },
    { rootMargin: "0px 0px -20% 0px" },
  );
  io.observe(closing);
  io.observe(footer);
}

/* ---------- Mega-menu ---------- */
document.querySelectorAll<HTMLElement>("[data-mega]").forEach((mega) => {
  const trigger = mega.querySelector<HTMLButtonElement>(".mega__trigger")!;
  const panel = mega.querySelector<HTMLElement>(".mega__panel")!;
  let hoverTimer = 0;
  const set = (open: boolean): void => {
    trigger.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    if (open) header?.classList.add("is-solid");
    else onScroll();
  };
  trigger.addEventListener("click", () => set(trigger.getAttribute("aria-expanded") !== "true"));
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  mega.addEventListener("pointerenter", () => { if (fine.matches) { clearTimeout(hoverTimer); hoverTimer = window.setTimeout(() => set(true), 120); } });
  mega.addEventListener("pointerleave", () => { if (fine.matches) { clearTimeout(hoverTimer); hoverTimer = window.setTimeout(() => set(false), 200); } });
  mega.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); trigger.focus(); } });
  mega.addEventListener("focusout", (e) => { if (!mega.contains(e.relatedTarget as Node)) set(false); });
  document.addEventListener("click", (e) => { if (!mega.contains(e.target as Node)) set(false); });
});

/* ---------- Bottom sheet (native <dialog>: focus trap + Esc for free) ---------- */
function initSheet(sheet: HTMLDialogElement): void {
  const panel = sheet.querySelector<HTMLElement>("[data-sheet-panel]")!;
  const grip = sheet.querySelector<HTMLElement>("[data-sheet-grip]");
  let opener: HTMLElement | null = null;
  let pushed = false;

  const open = (from: HTMLElement): void => {
    opener = from;
    sheet.showModal();
    document.body.classList.add("sheet-open");
    opener.setAttribute("aria-expanded", "true");
    history.pushState({ sheet: sheet.id }, "");
    pushed = true;
  };
  const close = (): void => {
    if (!sheet.open) return;
    if (reduceMotion) { sheet.close(); return; }
    panel.style.transition = `translate var(--d-base) var(--ease-emph)`;
    panel.style.translate = "0 100%";
    panel.addEventListener("transitionend", () => sheet.close(), { once: true });
  };
  sheet.addEventListener("close", () => {
    panel.style.transition = ""; panel.style.translate = "";
    document.body.classList.remove("sheet-open");
    opener?.setAttribute("aria-expanded", "false");
    opener?.focus();
    if (pushed) { pushed = false; history.back(); }
  });
  // Android/browser Back closes the sheet instead of leaving the page.
  window.addEventListener("popstate", () => { if (sheet.open) { pushed = false; close(); } });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });
  sheet.querySelectorAll("[data-sheet-close]").forEach((b) => b.addEventListener("click", close));
  grip?.addEventListener("click", close);
  sheet.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { pushed = false; }));

  // Drag to dismiss from the grip or the top of the panel.
  let startY = 0, dy = 0, dragging = false, t0 = 0;
  panel.addEventListener("pointerdown", (e) => {
    const fromGrip = (e.target as HTMLElement).closest("[data-sheet-grip]");
    if (!fromGrip && panel.scrollTop > 0) return;
    if (!fromGrip && (e.target as HTMLElement).closest("a, button, input, select, label")) return;
    dragging = true; startY = e.clientY; dy = 0; t0 = performance.now();
    panel.setPointerCapture(e.pointerId);
    panel.style.transition = "none";
  });
  panel.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dy = Math.max(0, e.clientY - startY);
    panel.style.translate = `0 ${dy}px`;
  });
  const end = (): void => {
    if (!dragging) return;
    dragging = false;
    const v = dy / Math.max(1, performance.now() - t0);
    if (dy > 110 || v > 0.6) close();
    else { panel.style.transition = "translate var(--d-base) var(--ease)"; panel.style.translate = "0 0"; }
  };
  panel.addEventListener("pointerup", end);
  panel.addEventListener("pointercancel", end);

  document.querySelectorAll<HTMLElement>(`[data-sheet-open="${sheet.id}"]`).forEach((btn) =>
    btn.addEventListener("click", () => open(btn)),
  );
}
document.querySelectorAll<HTMLDialogElement>("dialog[data-sheet]").forEach(initSheet);

/* ---------- Theme ---------- */
type ThemeChoice = "light" | "dark" | "system";
const media = matchMedia("(prefers-color-scheme: dark)");
const stored = (): ThemeChoice => {
  try { const v = localStorage.getItem("theme"); return v === "light" || v === "dark" ? v : "system"; } catch { return "system"; }
};
const applyTheme = (choice: ThemeChoice): void => {
  try { if (choice === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", choice); } catch { /* private mode */ }
  const dark = choice === "dark" || (choice === "system" && media.matches);
  root.dataset.theme = dark ? "dark" : "light";
  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((b) => {
    b.setAttribute("aria-pressed", String(dark));
    b.setAttribute("aria-label", dark ? "Theme: dark. Switch to light" : "Theme: light. Switch to dark");
  });
  document.querySelectorAll<HTMLInputElement>("[data-theme-choice]").forEach((r) => (r.checked = r.value === choice));
};
document.querySelectorAll("[data-theme-toggle]").forEach((b) =>
  b.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark")),
);
document.querySelectorAll<HTMLInputElement>("[data-theme-choice]").forEach((r) =>
  r.addEventListener("change", () => applyTheme(r.value as ThemeChoice)),
);
media.addEventListener("change", () => { if (stored() === "system") applyTheme("system"); });
applyTheme(stored());

/* ---------- Back to top ---------- */
document.querySelectorAll("[data-to-top]").forEach((b) =>
  b.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  }),
);

/* ---------- Install prompt: only after real engagement, never on first paint ---------- */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
const installBox = document.querySelector<HTMLElement>("[data-install]");
let deferred: BeforeInstallPromptEvent | null = null;
const views = Number(sessionStorage.getItem("pv") ?? "0") + 1;
sessionStorage.setItem("pv", String(views));
const dismissedAt = Number(localStorage.getItem("install-dismissed") ?? "0");
const recentlyDismissed = Date.now() - dismissedAt < 1000 * 60 * 60 * 24 * 30;
const maybeShowInstall = (): void => {
  if (!deferred || !installBox || recentlyDismissed || views < 2) return;
  window.setTimeout(() => { installBox.hidden = false; }, 4000);
};
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferred = e as BeforeInstallPromptEvent;
  maybeShowInstall();
});
installBox?.querySelector("[data-install-accept]")?.addEventListener("click", async () => {
  installBox.hidden = true;
  if (!deferred) return;
  await deferred.prompt();
  deferred = null;
});
installBox?.querySelector("[data-install-dismiss]")?.addEventListener("click", () => {
  installBox.hidden = true;
  localStorage.setItem("install-dismissed", String(Date.now()));
});

/* ---------- Service worker + connectivity ---------- */
// Registered in production builds only, so `astro dev` never serves stale cached files.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("/sw.js").catch(() => undefined); });
}
window.addEventListener("offline", () => toast("You are offline. Pages you have opened before still work.", "info"));
window.addEventListener("online", () => toast("Back online.", "ok", 3000));
