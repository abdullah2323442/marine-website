/** Small toast notifications in the shared live region (role=status via aria-live on the container). */
export type ToastTone = "info" | "ok" | "error";

export function toast(message: string, tone: ToastTone = "info", ms = 6000): void {
  const host = document.querySelector<HTMLElement>("[data-toaster]");
  if (!host) return;
  const el = document.createElement("div");
  el.className = `toast toast--${tone}`;
  const text = document.createElement("span");
  text.textContent = message;
  const close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss");
  close.textContent = "✕";
  close.addEventListener("click", () => el.remove());
  el.append(text, close);
  host.append(el);
  window.setTimeout(() => el.remove(), ms);
}
