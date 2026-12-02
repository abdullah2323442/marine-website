/**
 * Company details and site settings. Everything in [square brackets] or marked TODO is a
 * placeholder from the brief's open questions; all of them are listed in docs/content-todo.md.
 */
export const site = {
  /** TODO: company name. */
  name: "[Company Name]",
  shortName: "[Company]",
  descriptor: "Marine Services",
  /** TODO: custom domain with https://, no trailing slash. Must match public/CNAME. */
  url: "https://www.yourdomain.com",
  tagline: "We assure best service at all times.",
  description:
    "Ship repair, technical services, spares, survey, ship supply, safety equipment and 24/7 breakdown support for vessels in port and at anchor.",
  /** Year the company started. TODO */
  founded: "[Year]",

  contact: {
    /** TODO: main office line, as displayed and in tel: format. */
    phoneDisplay: "+000 0000 0000",
    phoneLink: "+00000000000",
    /** TODO: 24/7 emergency line. */
    emergencyDisplay: "+000 0000 0001",
    emergencyLink: "+00000000001",
    /** TODO: WhatsApp number, international format, digits only. */
    whatsapp: "00000000000",
    /** TODO */
    email: "info@yourdomain.com",
    careersEmail: "careers@yourdomain.com",
    /** TODO: office address lines. */
    address: { street: "[Street address]", city: "[City]", country: "[Country]", postcode: "" },
    /** TODO: office coordinates for the map pin and LocalBusiness schema. */
    geo: { lat: 0, lng: 0 },
    hours: "Office: [days], [hours]. Emergency line open 24 hours, every day.",
    /** Optional Google Maps embed src. Leave empty to show the static chart instead. */
    mapEmbedUrl: "",
    /** Time zone of the main office, used for the "local time" detail in the hero. TODO */
    timeZone: "UTC",
  },

  /**
   * Form delivery. GitHub Pages has no server, so enquiries, quotes and job applications are sent
   * through Web3Forms (https://web3forms.com, free tier). Paste the access key here; it is public by design.
   * Empty = forms fall back to opening the visitor's email app, plus the WhatsApp option.
   */
  web3formsAccessKey: "",

  /** Optional: path to the company profile PDF in /public, e.g. "/company-profile.pdf". */
  companyProfilePdf: "",

  social: { facebook: "", linkedin: "" },

  /**
   * Privacy-friendly analytics. Plausible needs no cookie banner. Leave empty to disable.
   * Example: "yourdomain.com"
   */
  plausibleDomain: "",

  /** TODO: replace every figure with the client's real numbers. Rendered as hull draft marks. */
  numbers: [
    { value: 120, suffix: "+", label: "Clients served" },
    { value: 10, suffix: "+", label: "Years in marine work" },
    { value: 500, suffix: "+", label: "Vessels attended" },
    { value: 12, suffix: "", label: "Ports covered" },
    { value: 900, suffix: "+", label: "Jobs completed" },
    { value: 2, suffix: "h", label: "Typical emergency response" },
  ],
} as const;

/** Placeholder badges render in `astro dev` only, so they never ship to visitors. */
export const showPlaceholders = import.meta.env.DEV;

export const whatsappLink = (text?: string): string =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/**
 * Where this build is published. The GitHub Pages workflow sets SITE_URL and BASE_PATH
 * (for example "/marine-website" before a custom domain is attached). Both are empty locally.
 */
const env: Record<string, string | undefined> = typeof process === "undefined" ? {} : process.env;
export const siteUrl: string = env["SITE_URL"] || site.url;
export const basePath: string = (env["BASE_PATH"] ?? "").replace(/\/$/, "");
/** A github.io address is a preview for review, so search engines are asked to skip it. */
export const isPreview: boolean = new URL(siteUrl).hostname.endsWith(".github.io");

export const absoluteUrl = (path: string): string => {
  const hasBase = basePath === "" || path === basePath || path.startsWith(`${basePath}/`);
  return new URL(hasBase ? path : basePath + path, siteUrl).href;
};
