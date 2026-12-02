interface Photo {
  src: string;
  caption: string;
  alt: string;
}

/**
 * Full-screen photo viewer on <dialog>: arrow keys, swipe, tap/click to zoom, preloads neighbours,
 * returns focus to the photo that opened it.
 */
export function initLightbox(): void {
  const dialog = document.querySelector<HTMLDialogElement>("dialog.lightbox");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const stage = dialog.querySelector<HTMLElement>(".lightbox__stage")!;
  const img = dialog.querySelector<HTMLImageElement>(".lightbox__img")!;
  const caption = dialog.querySelector<HTMLElement>(".lightbox__caption")!;
  const count = dialog.querySelector<HTMLElement>(".lightbox__count")!;
  const spinner = dialog.querySelector<HTMLElement>(".lightbox__loading")!;
  let photos: Photo[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;
  let zoomed = false;

  const preload = (i: number): void => {
    const p = photos[(i + photos.length) % photos.length];
    if (p) new Image().src = p.src;
  };
  const setZoom = (on: boolean, x = 50, y = 50): void => {
    zoomed = on;
    stage.classList.toggle("is-zoomed", on);
    img.style.transformOrigin = `${x}% ${y}%`;
  };
  const show = (i: number): void => {
    if (!photos.length) return;
    index = (i + photos.length) % photos.length;
    const p = photos[index]!;
    setZoom(false);
    spinner.hidden = false;
    img.classList.remove("is-loaded");
    img.onload = () => { spinner.hidden = true; img.classList.add("is-loaded"); };
    img.onerror = () => { spinner.hidden = true; caption.textContent = "This photo could not be loaded. Check your connection and try again."; };
    img.src = p.src;
    img.alt = p.alt;
    caption.textContent = p.caption;
    count.textContent = `${index + 1} of ${photos.length}`;
    preload(index + 1);
    preload(index - 1);
  };

  document.querySelectorAll<HTMLElement>("[data-gallery]").forEach((grid) => {
    grid.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".gal__open");
      if (!btn) return;
      const visible = Array.from(grid.querySelectorAll<HTMLButtonElement>(".gal__open")).filter((b) => b.offsetParent !== null);
      photos = visible.map((b) => ({ src: b.dataset.full ?? "", caption: b.dataset.caption ?? "", alt: b.dataset.alt ?? "" }));
      opener = btn;
      dialog.showModal();
      show(visible.indexOf(btn));
    });
  });

  const rtl = document.documentElement.dir === "rtl";
  dialog.querySelector(".lightbox__close")?.addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox__prev")?.addEventListener("click", () => show(index - 1));
  dialog.querySelector(".lightbox__next")?.addEventListener("click", () => show(index + 1));
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(rtl ? index + 1 : index - 1);
    if (e.key === "ArrowRight") show(rtl ? index - 1 : index + 1);
  });
  img.addEventListener("click", (e) => {
    const r = img.getBoundingClientRect();
    setZoom(!zoomed, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  });
  stage.addEventListener("click", (e) => { if (e.target === stage) dialog.close(); });
  dialog.addEventListener("close", () => {
    img.removeAttribute("src");
    setZoom(false);
    opener?.focus();
  });

  let startX: number | null = null;
  dialog.addEventListener("touchstart", (e) => { if (!zoomed) startX = e.touches[0]?.clientX ?? null; }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0]?.clientX;
    if (startX !== null && endX !== undefined && Math.abs(endX - startX) > 50) show(endX < startX ? index + 1 : index - 1);
    startX = null;
  });
}
