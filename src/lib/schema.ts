/** JSON-LD builders (schema.org). Values come from site.config so placeholders stay in one place. */
import { site, absoluteUrl } from "../site.config";

export interface Crumb {
  label: string;
  href: string;
}

const a = site.contact.address;

export const organizationSchema = (): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#org"),
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/icons/icon-512.png"),
  email: site.contact.email,
  telephone: site.contact.phoneLink,
  sameAs: [site.social.linkedin, site.social.facebook].filter(Boolean),
});

export const localBusinessSchema = (): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": absoluteUrl("/#business"),
  name: site.name,
  description: site.description,
  url: site.url,
  image: absoluteUrl("/og-image.jpg"),
  telephone: site.contact.phoneLink,
  email: site.contact.email,
  parentOrganization: { "@id": absoluteUrl("/#org") },
  address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, postalCode: a.postcode, addressCountry: a.country },
  geo: { "@type": "GeoCoordinates", latitude: site.contact.geo.lat, longitude: site.contact.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59", description: "Emergency line" },
  ],
});

export const breadcrumbSchema = (crumbs: Crumb[]): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.label,
    item: absoluteUrl(c.href),
  })),
});

export const faqSchema = (items: { q: string; a: string }[]): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (s: { title: string; summary: string; slug: string }): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.summary,
  url: absoluteUrl(`/services/${s.slug}/`),
  serviceType: s.title,
  provider: { "@id": absoluteUrl("/#org") },
  areaServed: "[Service area]",
});

export const articleSchema = (p: { title: string; description: string; date: Date; slug: string; image: string }): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: p.title,
  description: p.description,
  datePublished: p.date.toISOString(),
  dateModified: p.date.toISOString(),
  image: p.image,
  mainEntityOfPage: absoluteUrl(`/insights/${p.slug}/`),
  author: { "@type": "Organization", name: site.name },
  publisher: { "@id": absoluteUrl("/#org") },
});
