import type { IconName } from "./icons";

/** How we work: a real sequence, so it is numbered. */
export const process: { title: string; text: string; icon: IconName }[] = [
  { title: "Enquiry", text: "Send the vessel, port and what you need by form, WhatsApp or phone. An engineer reads it, not a call centre.", icon: "quote" },
  { title: "Survey and quote", text: "We review photos or attend on board, then send a written scope and price, usually within one working day.", icon: "compass" },
  { title: "Planning", text: "Permits, spares, tools and crew are arranged around your cargo plan and the vessel's ETA.", icon: "calendar" },
  { title: "Execution", text: "Work is done to class and maker standards, with daily progress updates to the master and superintendent.", icon: "wrench" },
  { title: "Handover and support", text: "You receive a report with photographs and test results, and a contact for any follow-up.", icon: "check" },
];

/** Why choose us (bento grid). TODO: confirm each claim with the client before launch. */
export const differentiators: { title: string; text: string; icon: IconName; size: "lg" | "md" | "sm" }[] = [
  { title: "24/7 response", text: "An engineer answers the emergency line at any hour, every day of the year.", icon: "headset", size: "lg" },
  { title: "Certified technicians", text: "Welders, fitters and engineers with the qualifications your class and owners require.", icon: "award", size: "md" },
  { title: "Genuine spares", text: "Genuine parts quoted by default; approved equivalents only when you choose them.", icon: "motor", size: "sm" },
  { title: "Transparent pricing", text: "Written scope and itemised price before work starts. No surprises on the invoice.", icon: "tag", size: "sm" },
  { title: "Port coverage", text: "Teams and stores in [n] ports, and attendance at anchorages by launch.", icon: "map", size: "md" },
  { title: "Safety record", text: "[Safety statistic to be supplied, for example days without a lost-time injury.]", icon: "shield", size: "md" },
];

export const values: { title: string; text: string; icon: IconName }[] = [
  { title: "Quality", text: "Work done to class and maker standards and checked by a second engineer before sign-off. If a repair fails, we come back.", icon: "award" },
  { title: "Safety", text: "Permits, gas checks and risk assessments come before every hot job. We follow your ship's rules and our own.", icon: "shield" },
  { title: "Efficiency", text: "We plan before boarding, bring the right tools and spares, and work around cargo so the ship sails on time.", icon: "bolt" },
];

/** General FAQs (home page, FAQPage schema). */
export const faqs: { q: string; a: string }[] = [
  { q: "Which ports do you cover?", a: "[TODO: list of ports.] We also attend vessels at anchorages by launch, and can travel to other ports for larger jobs." },
  { q: "How quickly can you attend a vessel?", a: "For emergencies in our ports, a technician can usually be on board within a few hours. Planned work is scheduled around the vessel's ETA." },
  { q: "How do I get a quote?", a: "Use the quote form, WhatsApp or email. Tell us the vessel, port, dates and what you need. Photographs help us quote faster." },
  { q: "Do you work at anchorage or only alongside?", a: "Both. Work at anchorage is supported by launch for people, tools and spares." },
  { q: "Do you work with class surveyors?", a: "Yes. Repairs affecting class are agreed with the attending surveyor, and we provide the records they need." },
  { q: "Can you supply spares and do the repair together?", a: "Yes. One order covers the parts and the labour, with one point of contact." },
  { q: "What information should a repair enquiry include?", a: "Vessel name and type, location and ETA, the equipment maker and model, what has failed, and any photographs or alarm logs." },
  { q: "How do you price jobs?", a: "Fixed price where the scope is clear, or itemised rates for labour and materials when it is not. Either way you see the price before work starts." },
  { q: "Do you offer 24-hour support?", a: "Yes. The emergency line is answered by an engineer at any hour." },
];

/** PLACEHOLDER testimonials: replace with real, attributed quotes the client has permission to use. */
export const testimonials: { quote: string; name: string; role: string; placeholder: boolean }[] = [
  { quote: "[Client quote about response time and the quality of a repair, in their own words.]", name: "[Name]", role: "[Technical superintendent, Company]", placeholder: true },
  { quote: "[Client quote about clear pricing and communication during a job.]", name: "[Name]", role: "[Master, Vessel name]", placeholder: true },
  { quote: "[Client quote about spares or ship supply arriving on time.]", name: "[Name]", role: "[Purchasing manager, Company]", placeholder: true },
];

/** PLACEHOLDER certifications and approvals. Never list one the company does not hold. */
export const certifications: { name: string; issuer: string; text: string; icon: IconName }[] = [
  { name: "[Quality management certification]", issuer: "[Certifying body]", text: "[Scope of certification]", icon: "award" },
  { name: "[Safety management certification]", issuer: "[Certifying body]", text: "[Scope of certification]", icon: "shield" },
  { name: "[Class society approval]", issuer: "[Class society]", text: "[Service supplier approval scope]", icon: "anchor" },
  { name: "[Liability insurance]", issuer: "[Insurer]", text: "[Cover and limit]", icon: "file" },
];

/**
 * SAMPLE trust-bar logos: free placeholder logos from logoipsum.com (made for mockups), in /public/logos.
 * Replace with real client and class-society logos only with their permission. Never use a logo of a
 * company, class society or certifier the business does not actually work with or hold approval from.
 */
export const trustLogos: { name: string; file: string; width: number; height: number; kind: "client" | "class" | "cert" }[] = [
  { name: "Sample client logo", file: "/logos/sample-01.svg", width: 132, height: 35, kind: "client" },
  { name: "Sample class society logo", file: "/logos/sample-02.svg", width: 311, height: 40, kind: "class" },
  { name: "Sample client logo", file: "/logos/sample-03.svg", width: 240, height: 40, kind: "client" },
  { name: "Sample certification body logo", file: "/logos/sample-04.svg", width: 169, height: 40, kind: "cert" },
  { name: "Sample client logo", file: "/logos/sample-05.svg", width: 88, height: 40, kind: "client" },
  { name: "Sample class society logo", file: "/logos/sample-06.svg", width: 303, height: 40, kind: "class" },
  { name: "Sample client logo", file: "/logos/sample-07.svg", width: 257, height: 45, kind: "client" },
  { name: "Sample certification body logo", file: "/logos/sample-08.svg", width: 268, height: 40, kind: "cert" },
];

/**
 * PLACEHOLDER ports for the coverage map. Positions are real coordinates for major hubs, used only so the
 * map can be reviewed. Replace with the ports the company actually serves.
 */
export const ports: { name: string; country: string; lat: number; lng: number; services: string; base?: boolean }[] = [
  { name: "[Home port]", country: "[Country]", lat: 22.3, lng: 91.8, services: "Main base: all services, 24/7", base: true },
  { name: "[Port 2]", country: "[Country]", lat: 1.26, lng: 103.84, services: "Repairs and spares" },
  { name: "[Port 3]", country: "[Country]", lat: 25.0, lng: 55.06, services: "Repairs, supply and survey" },
  { name: "[Port 4]", country: "[Country]", lat: 6.95, lng: 79.84, services: "Ship supply" },
  { name: "[Port 5]", country: "[Country]", lat: 19.0, lng: 72.85, services: "Survey and technical" },
  { name: "[Port 6]", country: "[Country]", lat: 13.08, lng: 80.29, services: "Spares delivery" },
];

/** PLACEHOLDER company timeline for the About page. */
export const timeline: { year: string; title: string; text: string }[] = [
  { year: "[Year]", title: "Company founded", text: "[How and where the company started.]" },
  { year: "[Year]", title: "[Milestone]", text: "[For example, first dry-dock contract or a new workshop.]" },
  { year: "[Year]", title: "[Milestone]", text: "[For example, certification achieved or a second port opened.]" },
  { year: "[Year]", title: "[Milestone]", text: "[For example, ship supply division launched.]" },
  { year: "Today", title: "[Current scale]", text: "[Team size, ports and services today.]" },
];

/** PLACEHOLDER leadership team. Photos go in /public/team. */
export const team: { name: string; role: string; bio: string }[] = [
  { name: "[Name]", role: "Managing Director", bio: "[Short background, years at sea or in ship repair.]" },
  { name: "[Name]", role: "Technical Manager", bio: "[Short background.]" },
  { name: "[Name]", role: "Operations Manager", bio: "[Short background.]" },
  { name: "[Name]", role: "HSEQ Manager", bio: "[Short background.]" },
];

/** PLACEHOLDER open roles for the Careers page. Empty the array to show the "no open roles" state. */
export const jobs: { slug: string; title: string; location: string; type: string; summary: string }[] = [
  { slug: "marine-fitter-welder", title: "[Marine fitter / welder]", location: "[Port]", type: "Full time", summary: "[Role summary, requirements and certificates needed.]" },
  { slug: "marine-engineer", title: "[Marine engineer]", location: "[Port]", type: "Full time", summary: "[Role summary, requirements and certificates needed.]" },
  { slug: "supply-coordinator", title: "[Ship supply coordinator]", location: "[City]", type: "Full time", summary: "[Role summary and requirements.]" },
];

/** Gallery categories (folder names in gallery-src/). */
export const galleryCategories: { slug: string; label: string }[] = [
  { slug: "repairs", label: "Repairs" },
  { slug: "dry-dock", label: "Dry dock" },
  { slug: "engine-room", label: "Engine room" },
  { slug: "safety", label: "Safety" },
  { slug: "supply", label: "Supply" },
  { slug: "team", label: "Team" },
];
