import type { IconName } from "./icons";

export type VesselSlug = "tankers" | "bulk-carriers" | "container-ships" | "offshore" | "tugs-workboats" | "passenger-yachts";

export interface Industry {
  slug: VesselSlug;
  title: string;
  icon: IconName;
  text: string;
  needs: string[];
  image: { id: string; alt: string };
}

export const industries: Industry[] = [
  {
    slug: "tankers",
    title: "Tankers",
    icon: "tanker",
    text: "Oil, chemical and gas carriers, where hot work needs strict gas-free procedures and every repair is planned around cargo safety.",
    needs: ["Gas-free hot work planning", "Cargo pump and pipeline repairs", "Inert gas and deck systems"],
    image: { id: "1697982890437-767ca101582d", alt: "Large vessel moored alongside a quay" },
  },
  {
    slug: "bulk-carriers",
    title: "Bulk carriers",
    icon: "bulk",
    text: "Hard-working hulls that need fast hatch, crane and hold repairs between load and discharge ports.",
    needs: ["Hatch cover and coaming repairs", "Deck crane maintenance", "Hold steel renewal"],
    image: { id: "1639013790891-77de149a4628", alt: "Weathered hull plating of a cargo ship" },
  },
  {
    slug: "container-ships",
    title: "Container ships",
    icon: "container",
    text: "Tight schedules and short port stays. We work to the berth window and finish before the last box is loaded.",
    needs: ["Lashing and cell guide repairs", "Reefer electrical support", "Short-window machinery work"],
    image: { id: "1673896493356-6684ede37a7d", alt: "Container cranes along the quay at sunset" },
  },
  {
    slug: "offshore",
    title: "Offshore vessels",
    icon: "offshore",
    text: "Supply, crew and support vessels with demanding equipment and client audit requirements.",
    needs: ["Deck machinery and cranes", "DP and electrical support", "Audit-ready records"],
    image: { id: "1778426091732-8624d385739a", alt: "Grey vessel with a red hull at a shipyard" },
  },
  {
    slug: "tugs-workboats",
    title: "Tugs and workboats",
    icon: "tug",
    text: "Harbour craft that cannot be out of service for long. Quick turnarounds and practical repairs.",
    needs: ["Winch and towing gear", "Propulsion and shafting", "Fendering and steelwork"],
    image: { id: "1763911660308-f38f2d54a466", alt: "Vessel in a graving dock with cranes behind" },
  },
  {
    slug: "passenger-yachts",
    title: "Passenger vessels and yachts",
    icon: "passenger",
    text: "Ferries, cruise tenders and yachts, where finish quality and guest-area work matter as much as the machinery.",
    needs: ["Lifesaving equipment service", "HVAC and hotel systems", "Discreet work in guest areas"],
    image: { id: "1746105562638-042665f401e3", alt: "Orange lifeboat attached to a ship's side" },
  },
];

export const industryBySlug = (slug: string): Industry | undefined => industries.find((i) => i.slug === slug);
