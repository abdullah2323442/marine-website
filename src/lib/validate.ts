/**
 * Pure validation helpers shared by every form (and unit-tested in tests/validate.test.ts).
 * No DOM access here, so the same rules can run anywhere.
 */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (v: string): boolean => EMAIL_RE.test(v.trim());

/** IMO ship numbers: 7 digits, last digit is a checksum of the first six weighted 7..2. */
export function isImo(v: string): boolean {
  const digits = v.replace(/^IMO\s*/i, "").trim();
  if (!/^\d{7}$/.test(digits)) return false;
  const sum = [...digits.slice(0, 6)].reduce((acc, d, i) => acc + Number(d) * (7 - i), 0);
  return sum % 10 === Number(digits[6]);
}

/** Phone numbers: digits, spaces, dashes, brackets; 6 to 15 digits in total (E.164 max). */
export function isPhone(v: string): boolean {
  if (!/^[\d\s()+-]+$/.test(v.trim())) return false;
  const n = v.replace(/\D/g, "").length;
  return n >= 6 && n <= 15;
}

export const minLength = (v: string, n: number): boolean => v.trim().length >= n;

/** Spam time trap: a person needs at least this long to fill a form. */
export const MIN_FILL_MS = 3500;
export const looksAutomated = (startedAt: number, now: number, honeypotFilled: boolean): boolean =>
  honeypotFilled || now - startedAt < MIN_FILL_MS;

/** Short human-readable reference, e.g. "Q-7K3M-2026". */
export function makeReference(prefix: string, now = new Date(), rand = Math.random): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) code += alphabet[Math.floor(rand() * alphabet.length)];
  return `${prefix}-${code}-${now.getFullYear()}`;
}

/** Turns labelled fields into a plain-text message body, skipping empty values. */
export function summarise(fields: [string, string | string[] | undefined][]): string {
  return fields
    .map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : (v ?? "").trim()] as const)
    .filter(([, v]) => v !== "")
    .map(([k, v]) => (v.includes("\n") ? `${k}:\n${v}` : `${k}: ${v}`))
    .join("\n");
}
