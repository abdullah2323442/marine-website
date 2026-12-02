/**
 * Multi-step quote flow: per-step validation with an error summary, progress, autosave to
 * sessionStorage, review screen with edit links, honeypot + time trap, and delivery that never
 * loses data (the saved draft is cleared only after a successful send).
 */
import { deliver, readDelivery, setFieldError, clearErrorsOnInput } from "./deliver";
import { isEmail, isImo, isPhone, minLength, looksAutomated, makeReference, summarise } from "../lib/validate";
import { toast } from "./toast";

const STORE = "quote-draft-v1";
const STEP_COUNT = 5;

export function initQuote(): void {
  const form = document.querySelector<HTMLFormElement>("#quote-form");
  if (!form) return;
  const steps = Array.from(form.querySelectorAll<HTMLElement>("[data-step]"));
  const dots = Array.from(form.querySelectorAll<HTMLElement>("[data-step-dot]"));
  const progress = form.querySelector<HTMLElement>("[data-progress]")!;
  const announce = form.querySelector<HTMLElement>("[data-step-announce]")!;
  const summary = form.querySelector<HTMLElement>("[data-error-summary]")!;
  const back = form.querySelector<HTMLButtonElement>("[data-back]")!;
  const next = form.querySelector<HTMLButtonElement>("[data-next]")!;
  const submit = form.querySelector<HTMLButtonElement>("[data-submit]")!;
  const saved = form.querySelector<HTMLElement>("[data-saved]")!;
  const review = form.querySelector<HTMLElement>("[data-review]")!;
  const done = document.querySelector<HTMLElement>("[data-done]")!;
  const startedAt = Date.now();
  let current = 0;

  const el = <T extends HTMLElement = HTMLInputElement>(name: string): T => form.elements.namedItem(name) as unknown as T;
  const val = (name: string): string => {
    const f = form.elements.namedItem(name);
    if (f instanceof RadioNodeList) return f.value;
    return (f as HTMLInputElement | null)?.value?.trim() ?? "";
  };
  const checkedServices = (): HTMLInputElement[] => Array.from(form.querySelectorAll<HTMLInputElement>('input[name="services"]:checked'));

  /* ---------- Autosave ---------- */
  const save = (): void => {
    const data: Record<string, string | string[]> = {};
    new FormData(form).forEach((v, k) => {
      if (k === "access_key" || k === "company_website") return;
      const prev = data[k];
      data[k] = prev === undefined ? String(v) : ([] as string[]).concat(prev, String(v));
    });
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ data, step: current }));
      saved.textContent = "Draft saved on this device.";
    } catch { /* storage full or disabled */ }
  };
  const restore = (): number => {
    let raw: string | null = null;
    try { raw = sessionStorage.getItem(STORE); } catch { return 0; }
    if (!raw) return 0;
    try {
      const { data, step } = JSON.parse(raw) as { data: Record<string, string | string[]>; step: number };
      for (const [k, v] of Object.entries(data)) {
        const values = Array.isArray(v) ? v : [v];
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${k}"]`).forEach((input) => {
          if (input instanceof HTMLInputElement && (input.type === "checkbox" || input.type === "radio")) input.checked = values.includes(input.value);
          else input.value = values[0] ?? "";
        });
      }
      saved.textContent = "We restored your saved draft.";
      return Math.min(Math.max(0, step), STEP_COUNT - 1);
    } catch { return 0; }
  };

  /* ---------- Validation per step ---------- */
  type Problem = { id: string; message: string };
  const validate = (step: number): Problem[] => {
    const p: Problem[] = [];
    const errTo = (id: string, message: string): void => { p.push({ id, message }); };
    if (step === 0) {
      if (!val("vesselType")) errTo("vtype", "Choose the vessel type.");
      const imo = val("imo");
      if (imo && !isImo(imo)) errTo("q-imo", "This IMO number does not look right. It has 7 digits; check the last digit or leave it empty.");
      if (!minLength(val("port"), 2)) errTo("q-port", "Enter the port or anchorage.");
    }
    if (step === 1 && checkedServices().length === 0) errTo("svc", "Choose at least one service, or Not sure.");
    if (step === 2) {
      if (!minLength(val("description"), 15)) errTo("q-desc", "Describe the work in a sentence or two (at least 15 characters).");
      const from = val("dateFrom"), to = val("dateTo");
      if (from && to && to < from) errTo("q-to", "The finish date is before the start date.");
    }
    if (step === 3) {
      if (!minLength(val("name"), 2)) errTo("q-name", "Enter your name.");
      if (!isEmail(val("email"))) errTo("q-email", "Enter an email address we can reply to, like name@company.com.");
      const phone = val("phone");
      if (phone && !isPhone(phone)) errTo("q-phone", "Enter a phone number using digits, for example 1712 345678.");
    }
    return p;
  };
  const showProblems = (problems: Problem[]): void => {
    form.querySelectorAll<HTMLElement>("[aria-invalid='true']").forEach((c) => setFieldError(c, ""));
    ["vtype-err", "svc-err"].forEach((id) => { const e = document.getElementById(id); if (e) e.textContent = ""; });
    if (!problems.length) { summary.hidden = true; return; }
    for (const pr of problems) {
      const control = document.getElementById(pr.id);
      if (control) setFieldError(control, pr.message);
      else { const e = document.getElementById(`${pr.id}-err`); if (e) e.textContent = pr.message; }
    }
    summary.innerHTML = `<strong>Please fix ${problems.length === 1 ? "this" : `these ${problems.length}`} before continuing:</strong><ul>${problems
      .map((pr) => `<li><a href="#${document.getElementById(pr.id) ? pr.id : `${pr.id}-err`}">${pr.message}</a></li>`)
      .join("")}</ul>`;
    summary.hidden = false;
    summary.focus();
  };
  summary.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    e.preventDefault();
    const target = document.querySelector<HTMLElement>(a.getAttribute("href") ?? "");
    const focusable = target?.matches("input, select, textarea") ? target : target?.closest("fieldset")?.querySelector<HTMLElement>("input");
    focusable?.focus();
  });

  /* ---------- Review ---------- */
  const fields = (): [string, string | string[] | undefined][] => [
    ["Vessel type", val("vesselType")],
    ["Vessel name", val("vesselName")],
    ["IMO", val("imo")],
    ["Port", val("port")],
    ["ETA", val("eta")],
    ["Services", checkedServices().map((c) => c.dataset.label ?? c.value)],
    ["Urgency", val("urgency")],
    ["Description", val("description")],
    ["Preferred start", val("dateFrom")],
    ["Finish by", val("dateTo")],
    ["Name", val("name")],
    ["Company", val("company")],
    ["Email", val("email")],
    ["Phone", val("phone") ? `${val("countryCode") === "other" ? "" : val("countryCode")} ${val("phone")}`.trim() : ""],
    ["WhatsApp OK", el<HTMLInputElement>("whatsappOk").checked ? "Yes" : "No"],
  ];
  const stepOf: Record<string, number> = { "Vessel type": 0, "Vessel name": 0, IMO: 0, Port: 0, ETA: 0, Services: 1, Urgency: 1, Description: 2, "Preferred start": 2, "Finish by": 2, Name: 3, Company: 3, Email: 3, Phone: 3, "WhatsApp OK": 3 };
  const renderReview = (): void => {
    review.replaceChildren();
    for (const [k, v] of fields()) {
      const text = Array.isArray(v) ? v.join(", ") : v ?? "";
      if (!text) continue;
      const row = document.createElement("div");
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = text;
      const edit = document.createElement("button");
      edit.type = "button"; edit.textContent = "Edit"; edit.setAttribute("aria-label", `Edit ${k.toLowerCase()}`);
      edit.addEventListener("click", () => go(stepOf[k] ?? 0));
      row.append(dt, dd, edit);
      review.append(row);
    }
  };

  /* ---------- Navigation ---------- */
  const go = (i: number, initial = false): void => {
    current = Math.min(Math.max(0, i), STEP_COUNT - 1);
    steps.forEach((s, j) => s.classList.toggle("is-active", j === current));
    dots.forEach((d, j) => { d.classList.toggle("is-current", j === current); d.classList.toggle("is-done", j < current); });
    progress.style.inlineSize = `${((current + 1) / STEP_COUNT) * 100}%`;
    back.hidden = current === 0;
    next.hidden = current === STEP_COUNT - 1;
    submit.hidden = current !== STEP_COUNT - 1;
    if (current === STEP_COUNT - 1) renderReview();
    announce.textContent = `Step ${current + 1} of ${STEP_COUNT}: ${dots[current]?.textContent?.replace(/^\d/, "") ?? ""}`;
    summary.hidden = true;
    if (initial) return; // first render: no focus move, scroll or save
    const legend = steps[current]?.querySelector<HTMLElement>(".qstep__legend");
    if (legend) { legend.tabIndex = -1; legend.focus({ preventScroll: true }); }
    form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    save();
  };
  next.addEventListener("click", () => {
    const problems = validate(current);
    if (problems.length) { showProblems(problems); return; }
    go(current + 1);
  });
  back.addEventListener("click", () => go(current - 1));

  /* ---------- Prefill and restore ---------- */
  clearErrorsOnInput(form);
  form.addEventListener("input", save);
  form.addEventListener("change", save);
  form.addEventListener("change", (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === "urgency") (document.querySelector("[data-emergency-note]") as HTMLElement).hidden = !t.value.startsWith("Emergency");
    if (t.name === "services") { const e2 = document.getElementById("svc-err"); if (e2) e2.textContent = ""; }
    if (t.name === "vesselType") { const e2 = document.getElementById("vtype-err"); if (e2) e2.textContent = ""; }
  });
  let startStep = restore();
  const preset = new URLSearchParams(location.search).get("service");
  if (preset) {
    const box = form.querySelector<HTMLInputElement>(`input[name="services"][value="${CSS.escape(preset)}"]`);
    if (box) box.checked = true;
    startStep = Math.max(startStep, 0);
  }
  form.classList.add("is-enhanced");
  go(startStep, true);

  /* ---------- Submit ---------- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    for (let s = 0; s < STEP_COUNT - 1; s++) {
      const problems = validate(s);
      if (problems.length) { go(s); showProblems(problems); return; }
    }
    const bot = looksAutomated(startedAt, Date.now(), val("company_website") !== "");
    const ref = makeReference("Q");
    if (bot) { finish(ref, false); return; }

    submit.classList.add("is-loading");
    submit.disabled = true;
    const subject = `Quote request ${ref}: ${val("vesselType")}${val("vesselName") ? ` "${val("vesselName")}"` : ""} at ${val("port")}`;
    const body = `Quote reference: ${ref}\n\n${summarise(fields())}`;
    const result = await deliver(readDelivery(form), subject, body, val("email"), { reference: ref });
    submit.classList.remove("is-loading");
    submit.disabled = false;
    if (result.ok) finish(ref, result.via === "mailto");
    else {
      summary.innerHTML = `<strong>Your request was not sent.</strong> ${result.message} Your answers are still saved here. Try again, or send the same details on <a data-wa-fallback href="#">WhatsApp</a>.`;
      summary.hidden = false;
      summary.focus();
      summary.querySelector<HTMLAnchorElement>("[data-wa-fallback]")?.addEventListener("click", (ev) => {
        ev.preventDefault();
        window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
      });
      toast("Quote not sent. Your answers are saved.", "error");
    }
  });

  const finish = (ref: string, viaMailto: boolean): void => {
    try { sessionStorage.removeItem(STORE); } catch { /* ignore */ }
    form.hidden = true;
    done.hidden = false;
    (done.querySelector("[data-ref]") as HTMLElement).textContent = ref;
    (done.querySelector("[data-mailto-note]") as HTMLElement).hidden = !viaMailto;
    const wa = done.querySelector<HTMLAnchorElement>("[data-wa-photos]");
    if (wa) wa.href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(`Photos for quote ${ref}`)}`;
    done.focus();
    done.scrollIntoView({ block: "start" });
  };
}
