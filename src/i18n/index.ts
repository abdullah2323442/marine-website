/**
 * i18n scaffold. English is the only language today. To add Arabic or Bengali:
 * 1. copy ./en.ts to ./ar.ts (or ./bn.ts) and translate the values;
 * 2. add the locale to `locales` below (Arabic uses dir: "rtl");
 * 3. add translated pages under src/pages/ar/ (Astro i18n routing) or a [lang] route.
 * Styles use logical CSS properties, so RTL layouts mirror without CSS changes.
 */
import { en, type Strings } from "./en";

export const locales = {
  en: { label: "English", dir: "ltr", hreflang: "en", strings: en },
  // ar: { label: "العربية", dir: "rtl", hreflang: "ar", strings: ar },
  // bn: { label: "বাংলা", dir: "ltr", hreflang: "bn", strings: bn },
} as const satisfies Record<string, { label: string; dir: "ltr" | "rtl"; hreflang: string; strings: Strings }>;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = "en";

export function useStrings(locale: Locale = defaultLocale): Strings {
  return locales[locale].strings;
}
