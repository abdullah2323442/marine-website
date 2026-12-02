/**
 * Form delivery for a static site. With a Web3Forms access key the message is emailed through
 * Web3Forms (spam-filtered on their side). Without a key, the visitor's email app opens with the
 * message filled in. Network and service errors are returned, never thrown, so forms can keep data.
 */
export interface Delivery {
  key: string;
  inbox: string;
  site: string;
}

export type DeliveryResult = { ok: true; via: "web3forms" | "mailto" } | { ok: false; message: string };

export function readDelivery(form: HTMLElement): Delivery {
  return { key: form.dataset.key ?? "", inbox: form.dataset.inbox ?? "", site: form.dataset.site ?? "" };
}

export async function deliver(d: Delivery, subject: string, body: string, replyTo: string, extra: Record<string, string> = {}): Promise<DeliveryResult> {
  if (!d.key) {
    window.location.href = `mailto:${d.inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { ok: true, via: "mailto" };
  }
  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: d.key, subject, from_name: `${d.site} website`, replyto: replyTo, message: body, botcheck: false, ...extra }),
      signal: controller.signal,
    });
    window.clearTimeout(timeout);
    const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
    if (res.ok && json.success) return { ok: true, via: "web3forms" };
    return { ok: false, message: json.message ? `The form service said: ${json.message}` : `The form service returned error ${res.status}.` };
  } catch (e) {
    const aborted = e instanceof DOMException && e.name === "AbortError";
    return { ok: false, message: aborted ? "The connection timed out." : navigator.onLine ? "The form service could not be reached." : "You appear to be offline." };
  }
}

/** Wires floating-label fields to show and clear inline errors. */
export function setFieldError(control: HTMLElement, message: string): void {
  const id = control.id;
  const err = document.getElementById(`${id}-err`);
  control.setAttribute("aria-invalid", message ? "true" : "false");
  if (message) {
    const described = new Set((control.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean));
    described.add(`${id}-err`);
    control.setAttribute("aria-describedby", [...described].join(" "));
  }
  if (err) err.textContent = message;
}

export function clearErrorsOnInput(root: HTMLElement): void {
  root.addEventListener("input", (e) => {
    const t = e.target as HTMLElement;
    if (t.getAttribute("aria-invalid") === "true") setFieldError(t, "");
  });
}
