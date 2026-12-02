/**
 * Motion: scroll reveals (once), count-up numbers, gentle parallax, magnetic buttons and the
 * cursor spotlight on dark bands (fine pointers only). All of it is skipped under reduced motion.
 */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Reveal ---------- */
const reveal = (el: Element): void => el.classList.add("is-in");
if (reduce || !("IntersectionObserver" in window)) {
  document.querySelectorAll("[data-reveal]").forEach(reveal);
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
}

/* ---------- Count up (ease-out, once) ---------- */
const format = (n: number): string => Math.round(n).toLocaleString("en");
export function countUp(el: HTMLElement): void {
  const target = Number(el.dataset.count ?? "0");
  if (reduce) { el.textContent = format(target); return; }
  const dur = 1400;
  const start = performance.now();
  const tick = (now: number): void => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = format(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
document.querySelectorAll<HTMLElement>("[data-count-group]").forEach((group) => {
  const nums = group.querySelectorAll<HTMLElement>("[data-count]");
  if (reduce || !("IntersectionObserver" in window)) { nums.forEach(countUp); group.classList.add("is-in"); return; }
  nums.forEach((n) => (n.textContent = "0"));
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    group.classList.add("is-in");
    nums.forEach((n, i) => window.setTimeout(() => countUp(n), 250 + i * 120));
    io.disconnect();
  }, { threshold: 0.3 });
  io.observe(group);
});

/* ---------- Parallax (transform only, visible elements only) ---------- */
if (!reduce) {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
  if (items.length) {
    let raf = 0;
    const update = (): void => {
      const vh = window.innerHeight;
      for (const el of items) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const speed = Number(el.dataset.parallax ?? "0.08");
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      }
      raf = 0;
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    update();
  }
}

/* ---------- Magnetic primary buttons + spotlight (desktop pointers only) ---------- */
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      btn.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.translate = ""; });
  });
  document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}
