import type { IconName } from "./icons";
import { useStrings } from "../i18n";

const t = useStrings();

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
}

/** Desktop header links (Services opens the mega-menu). */
export const primaryNav: NavItem[] = [
  { href: "/about/", label: t.nav.about, icon: "anchor" },
  { href: "/services/", label: t.nav.services, icon: "wrench" },
  { href: "/industries/", label: t.nav.industries, icon: "container" },
  { href: "/projects/", label: t.nav.projects, icon: "briefcase" },
  { href: "/gallery/", label: t.nav.gallery, icon: "image" },
  { href: "/contact/", label: t.nav.contact, icon: "phone" },
];

/** Mobile bottom tab bar. Quote is the raised centre action. */
export const tabNav: (NavItem & { primary?: boolean; sheet?: boolean })[] = [
  { href: "/", label: t.nav.home, icon: "home" },
  { href: "/services/", label: t.nav.services, icon: "wrench" },
  { href: "/quote/", label: t.nav.quote, icon: "quote", primary: true },
  { href: "/gallery/", label: t.nav.gallery, icon: "image" },
  { href: "#more", label: t.nav.more, icon: "more", sheet: true },
];

/** "More" bottom sheet on mobile. */
export const moreNav: NavItem[] = [
  { href: "/about/", label: t.nav.about, icon: "anchor" },
  { href: "/projects/", label: t.nav.projects, icon: "briefcase" },
  { href: "/industries/", label: t.nav.industries, icon: "container" },
  { href: "/quality-safety/", label: t.nav.safety, icon: "shield" },
  { href: "/insights/", label: t.nav.insights, icon: "file" },
  { href: "/careers/", label: t.nav.careers, icon: "users" },
  { href: "/contact/", label: t.nav.contact, icon: "phone" },
];

export const legalNav: { href: string; label: string }[] = [
  { href: "/privacy/", label: "Privacy policy" },
  { href: "/terms/", label: "Terms of use" },
  { href: "/cookies/", label: "Cookie notice" },
];

export const isActive = (pathname: string, href: string): boolean => {
  // Astro.url.pathname includes the base path when the site is served from a sub-folder.
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const path = pathname.slice(base.length).replace(/\/?$/, "/");
  return href === "/" ? path === "/" : path.startsWith(href);
};
