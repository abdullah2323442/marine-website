import type { IconName } from "./icons";
import type { VesselSlug } from "./industries";

export interface ScopeItem {
  title: string;
  text: string;
  icon: IconName;
}

export interface Service {
  slug: string;
  title: string;
  /** Short label for nav and chips. */
  short: string;
  icon: IconName;
  /** One line for cards. */
  summary: string;
  /** Opening paragraphs on the service page. */
  overview: string[];
  scope: ScopeItem[];
  vessels: VesselSlug[];
  faqs: { q: string; a: string }[];
  /** Unsplash photo id (temporary). */
  image: { id: string; alt: string };
}

/** TODO: final service list and wording to be confirmed by the client. */
export const services: Service[] = [
  {
    slug: "ship-repair",
    title: "Ship repair and maintenance",
    short: "Ship repair",
    icon: "hull",
    summary: "Steel, piping and machinery repairs alongside, at anchor or in dry dock.",
    overview: [
      "Our fitters and welders carry out planned maintenance and unplanned repairs to class and owner specifications. Work is scheduled around cargo operations so the vessel keeps its sailing time.",
      "Every job starts with a site visit or photographs, a written scope and a fixed or itemised price, and ends with a repair report and photographs for your superintendent.",
    ],
    scope: [
      { title: "Hull and deck steelwork", text: "Plate renewal, doublers, fractures, bulwarks and hatch coamings.", icon: "hull" },
      { title: "Piping and valves", text: "Renewal of sea water, ballast, fuel and steam lines; valve overhaul and pressure testing.", icon: "wrench" },
      { title: "Machinery repairs", text: "Pumps, compressors, purifiers, winches and steering gear.", icon: "motor" },
      { title: "Dry-dock support", text: "Specification, supervision and labour for dry-dock periods.", icon: "crane" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats"],
    faqs: [
      { q: "Can you repair while the ship is working cargo?", a: "Usually, yes. We plan hot work and isolations with the master and terminal so most afloat repairs run alongside cargo operations." },
      { q: "Do you work to class requirements?", a: "Yes. Repairs that affect class are agreed with the attending surveyor before work starts, and we supply the records they need to close the item." },
      { q: "How quickly can you attend?", a: "For vessels in our ports, a technician can usually attend the same day. Larger crews are arranged around the vessel's ETA." },
    ],
    image: { id: "1747990929876-720eff2564f5", alt: "Vessel with a red hull in dry dock, ready for repair" },
  },
  {
    slug: "technical-services",
    title: "Technical services",
    short: "Technical",
    icon: "gauge",
    summary: "Marine engineers on board for engines, electrics, automation and troubleshooting.",
    overview: [
      "Engine-room problems rarely wait for the next scheduled port. Our engineers diagnose and repair main and auxiliary machinery, electrical systems and controls, and leave a written report with findings and recommendations.",
      "We work from the maker's manuals and your planned maintenance system, so your records stay complete.",
    ],
    scope: [
      { title: "Main and auxiliary engines", text: "Overhauls, unit decarbonisation, fuel injection and turbocharger work.", icon: "motor" },
      { title: "Electrical and automation", text: "Switchboards, motors, alarm and monitoring systems, sensors and wiring faults.", icon: "bolt" },
      { title: "Boilers and purifiers", text: "Inspection, cleaning, burner service and safety-valve setting.", icon: "gauge" },
      { title: "Troubleshooting", text: "Fault finding with the crew, by video call first if that saves an attendance.", icon: "search" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats", "passenger-yachts"],
    faqs: [
      { q: "Do you work on all engine makes?", a: "We work on the common two-stroke and four-stroke makes and their auxiliaries. Tell us the maker and model when you enquire and we confirm before attending." },
      { q: "Can you help remotely first?", a: "Yes. Many faults can be narrowed down with photographs, alarm logs and a video call before anyone travels to the ship." },
    ],
    image: { id: "1685720543547-cc4873188c75", alt: "Ship's engine control room with switchboards" },
  },
  {
    slug: "spares",
    title: "Motors and spare parts supply",
    short: "Spares",
    icon: "motor",
    summary: "Genuine and approved spares and electric motors, delivered to the ship.",
    overview: [
      "Send the maker, model and part numbers, or a photograph of the nameplate, and we source genuine or approved equivalent parts. We deliver to the vessel or through your agent, with the paperwork your office needs.",
    ],
    scope: [
      { title: "Engine and pump spares", text: "Genuine or approved equivalents with certificates where required.", icon: "wrench" },
      { title: "Electric motors", text: "Supply, rewinding and balancing of marine motors.", icon: "motor" },
      { title: "Propulsion parts", text: "Propeller, shaft and seal components sourced to drawing.", icon: "propeller" },
      { title: "Consumables", text: "Filters, gaskets, seals, bearings and fasteners.", icon: "supply" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats", "passenger-yachts"],
    faqs: [
      { q: "Do you supply genuine parts only?", a: "We quote genuine parts by default and offer approved equivalents as a clearly marked alternative, so you choose." },
      { q: "Can you deliver to a ship at anchor?", a: "Yes, by launch, coordinated with your agent and the vessel's schedule." },
    ],
    image: { id: "1655874837055-7adc909ae602", alt: "Marine machinery in an engine room" },
  },
  {
    slug: "survey",
    title: "Consultation and survey",
    short: "Survey",
    icon: "compass",
    summary: "Condition and damage surveys, inspections and practical technical advice.",
    overview: [
      "Independent inspections to support repair, purchase and insurance decisions. Reports are clear and photographed, with recommendations ranked by urgency so you know what to do first.",
    ],
    scope: [
      { title: "Condition surveys", text: "Hull, machinery and equipment condition with photographs.", icon: "eye" },
      { title: "Damage surveys", text: "Cause, extent and repair recommendations after an incident.", icon: "alert" },
      { title: "Pre-purchase inspections", text: "Practical condition review before you buy or charter.", icon: "search" },
      { title: "Repair specifications", text: "Scope, quantities and tender documents for yards and contractors.", icon: "file" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats", "passenger-yachts"],
    faqs: [
      { q: "Are your surveys independent?", a: "Yes. When we survey, we say so if we would also quote for the repair, and you are free to use any contractor." },
    ],
    image: { id: "1771156878997-5939a54ee10f", alt: "Bow of a large ship seen from below" },
  },
  {
    slug: "ship-supply",
    title: "Ship supply and chandlery",
    short: "Ship supply",
    icon: "supply",
    summary: "Provisions, deck and engine stores delivered to meet your port call.",
    overview: [
      "Send your requisition and we deliver provisions, stores and chemicals on time, with one invoice per port call. We check quantities against the requisition before anything leaves the warehouse.",
    ],
    scope: [
      { title: "Provisions", text: "Fresh, frozen and dry provisions, and bonded stores.", icon: "supply" },
      { title: "Deck and engine stores", text: "Ropes, paints, tools, hardware and consumables.", icon: "wrench" },
      { title: "Lubricants and chemicals", text: "Oils, greases, water treatment and cleaning chemicals.", icon: "gauge" },
      { title: "Cabin and galley", text: "Linen, crockery, cleaning and cabin supplies.", icon: "home" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats", "passenger-yachts"],
    faqs: [
      { q: "How far ahead should we send the requisition?", a: "48 hours before arrival is ideal. Urgent items can often be delivered the same day." },
    ],
    image: { id: "1634638022845-1ab614a94128", alt: "Container ship loaded with cargo" },
  },
  {
    slug: "safety",
    title: "Safety equipment and inspection",
    short: "Safety",
    icon: "lifering",
    summary: "Supply, inspection and servicing of lifesaving and firefighting equipment.",
    overview: [
      "We supply and service lifesaving and firefighting equipment and keep the records your crew and auditors ask for. Service reminders are planned around your vessel's trading pattern.",
    ],
    scope: [
      { title: "Lifesaving appliances", text: "Lifejackets, lifebuoys, immersion suits and pyrotechnics.", icon: "lifering" },
      { title: "Firefighting equipment", text: "Portable extinguishers, hoses, fixed-system checks.", icon: "siren" },
      { title: "Lifeboats and davits", text: "Inspection support and maintenance of launching appliances.", icon: "anchor" },
      { title: "Records", text: "Inspection reports and certificates ready for audits.", icon: "file" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats", "passenger-yachts"],
    faqs: [
      { q: "Do you hold maker approvals for servicing?", a: "[TODO: list the approvals and authorisations the company actually holds.]" },
    ],
    image: { id: "1762787804984-51850abbd5d4", alt: "Orange lifeboats mounted on the side of a ship" },
  },
  {
    slug: "emergency-support",
    title: "Emergency and breakdown support",
    short: "Emergency",
    icon: "siren",
    summary: "A 24-hour line and a team ready to attend when something fails in port.",
    overview: [
      "Call or message the emergency line at any hour. An engineer answers, asks the questions that matter, and either talks the crew through a fix or mobilises a team with the right tools and spares.",
    ],
    scope: [
      { title: "24-hour line", text: "Answered by an engineer, not a call centre.", icon: "headset" },
      { title: "Rapid attendance", text: "Technicians and tools mobilised to the berth or anchorage.", icon: "bolt" },
      { title: "Temporary repairs", text: "Safe temporary repairs to let the vessel sail, agreed with class where needed.", icon: "wrench" },
      { title: "Follow-up", text: "Permanent repair plan and spares ordered for the next port.", icon: "calendar" },
    ],
    vessels: ["tankers", "bulk-carriers", "container-ships", "offshore", "tugs-workboats", "passenger-yachts"],
    faqs: [
      { q: "What should we send when we call?", a: "Vessel name, position or berth, what failed, alarms shown, and photographs or a short video if you can." },
    ],
    image: { id: "1707064892275-a3088e8240be", alt: "Welder working at night with sparks flying" },
  },
];

export const serviceBySlug = (slug: string): Service | undefined => services.find((s) => s.slug === slug);
