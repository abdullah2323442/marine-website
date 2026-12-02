/**
 * Single-step forms (contact, careers). Validates from the markup (required, type=email, type=tel,
 * data-min), shows inline errors and a summary, applies the honeypot + time trap, delivers, and
 * keeps everything the visitor typed if sending fails.
 */
import { deliver, readDelivery, setFieldError, clearErrorsOnInput } from "./deliver";
import { isEmail, isPhone, looksAutomated, makeReference, summarise } from "../lib/validate";
import { toast } from "./toast";

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export function initEnquiryForms(): void {
  document.querySelectorAll<HTMLFormElement>("form[data-enquiry]").forEach((form) => {
    const startedAt = Date.now();
    const summary = form.querySelector<HTMLElement>("[data-error-summary]")!;
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const success = document.getElementById(form.dataset.success ?? "");
    const prefix = form.dataset.prefix ?? "E";
    clearErrorsOnInput(form);

    const preset = new URLSearchParams(location.search);
    form.querySelectorAll<HTMLSelectElement>("select[data-preset]").forEach((sel) => {
      const v = preset.get(sel.dataset.preset ?? "");
      if (v && Array.from(sel.options).some((o) => o.value === v)) sel.value = v;
    });

    const controls = (): Control[] =>
      Array.from(form.querySelectorAll<Control>(".field__control")).filter((c) => !c.closest(".trap"));
    const labelOf = (c: Control): string => form.querySelector(`label[for="${c.id}"]`)?.childNodes[0]?.textContent?.trim() ?? c.name;

    const validate = (): { c: Control; m: string }[] => {
      const out: { c: Control; m: string }[] = [];
      for (const c of controls()) {
        const v = c.value.trim();
        const min = Number(c.dataset.min ?? (c.required ? 2 : 0));
        if (c.required && v.length < min) {
          const m = c.dataset.msg ?? (c.type === "email" ? "Enter your email address so we can reply." : c.type === "tel" ? "Enter a phone number with the country code." : `Enter ${labelOf(c).toLowerCase()}.`);
          out.push({ c, m });
        }
        else if (v && c.type === "email" && !isEmail(v)) out.push({ c, m: "Enter an email address we can reply to, like name@company.com." });
        else if (v && c.type === "tel" && !isPhone(v)) out.push({ c, m: "Enter a phone number using digits, with the country code." });
        else if (v && c.type === "url" && !/^https?:\/\/\S+\.\S+/.test(v)) out.push({ c, m: "Enter a full link starting with https://" });
      }
      return out;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      controls().forEach((c) => setFieldError(c, ""));
      const problems = validate();
      if (problems.length) {
        problems.forEach(({ c, m }) => setFieldError(c, m));
        summary.innerHTML = `<strong>Please fix ${problems.length === 1 ? "this" : `these ${problems.length}`}:</strong><ul>${problems
          .map(({ c, m }) => `<li><a href="#${c.id}">${m}</a></li>`).join("")}</ul>`;
        summary.hidden = false;
        problems[0]?.c.focus();
        return;
      }
      summary.hidden = true;
      const trap = form.querySelector<HTMLInputElement>("input.trap");
      const ref = makeReference(prefix);
      const fields = controls().map((c) => [labelOf(c), c instanceof HTMLSelectElement ? c.selectedOptions[0]?.textContent ?? "" : c.value] as [string, string]);
      if (looksAutomated(startedAt, Date.now(), !!trap?.value)) { done(ref, false); return; }

      submit.classList.add("is-loading");
      submit.disabled = true;
      const email = (form.querySelector<HTMLInputElement>('input[type="email"]')?.value ?? "").trim();
      const name = (form.querySelector<HTMLInputElement>('input[autocomplete="name"]')?.value ?? "").trim();
      const result = await deliver(readDelivery(form), `${form.dataset.subject ?? "Website enquiry"} ${ref} from ${name}`, `Reference: ${ref}\n\n${summarise(fields)}`, email, { reference: ref });
      submit.classList.remove("is-loading");
      submit.disabled = false;
      if (result.ok) done(ref, result.via === "mailto");
      else {
        summary.innerHTML = `<strong>Your message was not sent.</strong> ${result.message} Everything you typed is still here, so you can try again or use WhatsApp.`;
        summary.hidden = false;
        summary.focus();
        toast("Message not sent. Your text is kept.", "error");
      }
    });

    const done = (ref: string, viaMailto: boolean): void => {
      form.reset();
      if (!success) { toast("Message sent.", "ok"); return; }
      form.hidden = true;
      success.hidden = false;
      success.querySelectorAll("[data-ref]").forEach((n) => (n.textContent = ref));
      success.querySelectorAll<HTMLElement>("[data-mailto-note]").forEach((n) => (n.hidden = !viaMailto));
      success.focus();
    };
  });
}
