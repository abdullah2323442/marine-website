import type { VesselSlug } from "./industries";

export interface Project {
  slug: string;
  title: string;
  vessel: VesselSlug;
  services: string[];
  /** TODO: real values from the client's job records. */
  port: string;
  year: string;
  duration: string;
  summary: string;
  challenge: string;
  scope: string[];
  outcome: string;
  before: { id: string; alt: string };
  after: { id: string; alt: string };
  /** True until replaced with a real, client-approved case study. */
  placeholder: boolean;
}

/**
 * SAMPLE case studies. They describe typical jobs so the layout can be reviewed, but they are not
 * real projects. Replace each with a real job (with the vessel owner's permission) before launch.
 */
export const projects: Project[] = [
  {
    slug: "hull-steel-renewal-dry-dock",
    title: "Hull steel renewal during a dry-dock period",
    vessel: "bulk-carriers",
    services: ["ship-repair", "survey"],
    port: "[Port]",
    year: "[Year]",
    duration: "[n] days",
    summary: "Wasted side-shell plating renewed and coated inside a fixed dock window.",
    challenge: "Thickness measurements found side-shell plating below the class limit, and the dock booking could not be extended.",
    scope: ["Thickness measurement review with the attending surveyor", "Plate renewal and welding", "Blasting and coating of renewed areas", "Repair report with photographs"],
    outcome: "[Outcome to be supplied by the client, for example completed within the dock window and accepted by class.]",
    before: { id: "1639013790891-77de149a4628", alt: "Weathered hull plating before repair" },
    after: { id: "1747990929876-720eff2564f5", alt: "Freshly coated red hull in dry dock" },
    placeholder: true,
  },
  {
    slug: "main-engine-overhaul-at-anchor",
    title: "Main engine unit overhaul at anchor",
    vessel: "tankers",
    services: ["technical-services", "spares"],
    port: "[Port]",
    year: "[Year]",
    duration: "[n] hours",
    summary: "Cylinder unit overhauled at the anchorage with spares delivered by launch.",
    challenge: "High exhaust temperature on one unit while the vessel waited at anchor for a berth.",
    scope: ["Remote fault review with the chief engineer", "Unit overhaul by our engineers", "Spares sourced and delivered by launch", "Performance check and report"],
    outcome: "[Outcome to be supplied by the client.]",
    before: { id: "1660543228631-3f2341090afe", alt: "Engine room machinery and pipework" },
    after: { id: "1685720543547-cc4873188c75", alt: "Engine control room after the job" },
    placeholder: true,
  },
  {
    slug: "lifesaving-equipment-annual-service",
    title: "Lifesaving equipment service before an audit",
    vessel: "passenger-yachts",
    services: ["safety"],
    port: "[Port]",
    year: "[Year]",
    duration: "[n] days",
    summary: "Lifesaving and firefighting equipment checked, serviced and documented ahead of an inspection.",
    challenge: "Several items were near their service due dates with an inspection scheduled at the next port.",
    scope: ["Inventory against the safety plan", "Service and replacement of due items", "Updated records for the crew and auditor"],
    outcome: "[Outcome to be supplied by the client.]",
    before: { id: "1746105562638-042665f401e3", alt: "Lifeboat in its davit before service" },
    after: { id: "1762787804984-51850abbd5d4", alt: "Row of lifeboats after service" },
    placeholder: true,
  },
  {
    slug: "emergency-pipe-repair-alongside",
    title: "Emergency sea-water pipe repair alongside",
    vessel: "container-ships",
    services: ["emergency-support", "ship-repair"],
    port: "[Port]",
    year: "[Year]",
    duration: "[n] hours",
    summary: "Leaking sea-water line repaired overnight so the vessel kept its berth window.",
    challenge: "A cooling sea-water line failed during cargo operations, with departure planned for the next morning.",
    scope: ["Night call-out and isolation with the crew", "Pipe section fabricated and fitted", "Pressure test and handover"],
    outcome: "[Outcome to be supplied by the client.]",
    before: { id: "1707064892275-a3088e8240be", alt: "Welding work at night" },
    after: { id: "1758574697274-ebbbd08ec0d9", alt: "Welder finishing work on a hull" },
    placeholder: true,
  },
];

export const projectBySlug = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
