/**
 * Sightseeing packages, as sent by the owner (spellings cleaned up).
 * Prices are per vehicle. Edit prices, durations or places here and the whole site updates:
 * home + sightseeing page cards, place pages, booking form, booking email and WhatsApp message.
 */

export type VehicleTier = "sedan" | "suv" | "bus";

/** Prices are per vehicle TYPE: Sedan = any 5-seater car, SUV = any 7-seater (Ertiga, Innova Crysta…) */
export const vehicleTiers: { id: VehicleTier; label: string; model: string; examples: string }[] = [
  { id: "sedan", label: "Sedan", model: "5-seater", examples: "Dzire or any 5-seater car" },
  { id: "suv", label: "SUV", model: "7-seater", examples: "Ertiga, Innova Crysta or any 7-seater" },
  { id: "bus", label: "Bus", model: "14–20 seater", examples: "14, 17 or 20 seater" },
];

/**
 * A stop in a package. `slug` links to its /places/<slug>/ page when we have one.
 * `extra` = the matching "nearby place" slug in data/extras.ts, so the booking form
 * doesn't offer it as an extra-charge add-on when the package already includes it.
 */
export type Stop = { name: string; slug?: string; note?: string; extra?: string };

export type TourPackage = {
  id: "full" | "deluxe" | "lohagad" | "super-deluxe" | "premium";
  name: string;
  /** Shown on the card, e.g. "5 hours" */
  duration: string;
  tagline: string;
  price: { sedan: number; suv: number; bus: [number, number] };
  /** Single-day packages */
  stops?: Stop[];
  /** Multi-day packages */
  days?: { label: string; stops: Stop[] }[];
};

const S = {
  lonavalaLake: { name: "Lonavala Lake", slug: "lonavala-lake" },
  bhushiDam: { name: "Bhushi Dam", slug: "bhushi-dam" },
  lionsPoint: { name: "Lions Point", slug: "lions-point" },
  shootingPoint: { name: "Shooting Point" },
  waxMuseum: { name: "Wax Museum", slug: "wax-museum" },
  narayaniDham: { name: "Narayani Dham", slug: "narayani-dham" },
  khandalaLake: { name: "Khandala Lake", slug: "khandala-lake", note: "boating" },
  sunsetPoint: { name: "Sunset Point", slug: "sunset-point" },
  rajmachiGarden: { name: "Rajmachi Garden", slug: "rajmachi-point" },
  maproGarden: { name: "Mapro Garden", slug: "mapro-garden" },
  karlaOrBhaja: { name: "Karla or Bhaja Caves" },
  bhajaCaves: { name: "Bhaja Caves", extra: "bhaja-caves" },
  bhajaOrKarla: { name: "Bhaja or Karla Caves" },
  lohagadFort: { name: "Lohagad Fort", extra: "lohagad-fort" },
  pawnaLake: { name: "Pawna Lake", extra: "pawna-lake" },
  bhajaWaterfall: { name: "Bhaja Waterfall", note: "rainy season" },
  dinosaurPark: { name: "Dinosaur Park", slug: "dinosaur-park" },
} satisfies Record<string, Stop>;

/** The 10 core Lonavala–Khandala spots shared by most packages */
const core: Stop[] = [
  S.lonavalaLake, S.bhushiDam, S.lionsPoint, S.shootingPoint, S.waxMuseum,
  S.narayaniDham, S.khandalaLake, S.sunsetPoint, S.rajmachiGarden, S.maproGarden,
];

export const packages: TourPackage[] = [
  {
    id: "full",
    name: "Full Sightseeing",
    duration: "5 hours",
    tagline: "All the Lonavala & Khandala favourites in one easy loop.",
    price: { sedan: 1850, suv: 2150, bus: [4500, 6000] },
    stops: core,
  },
  {
    id: "deluxe",
    name: "Deluxe Sightseeing",
    duration: "6 hours",
    tagline: "The full loop, plus the ancient rock-cut caves.",
    price: { sedan: 2550, suv: 2950, bus: [5000, 6500] },
    stops: [...core, S.karlaOrBhaja],
  },
  {
    id: "lohagad",
    name: "Lohagad Package",
    duration: "5 hours",
    tagline: "Fort, caves and lake: Lonavala's adventurous side.",
    price: { sedan: 2200, suv: 2500, bus: [5000, 6000] },
    stops: [S.lohagadFort, S.bhajaCaves, S.pawnaLake, S.bhajaWaterfall],
  },
  {
    id: "super-deluxe",
    name: "Super Deluxe Sightseeing",
    duration: "8 hours",
    tagline: "The full loop, Bhaja Caves, Lohagad Fort and Dinosaur Park.",
    price: { sedan: 3250, suv: 3650, bus: [6500, 8000] },
    stops: [...core, S.bhajaCaves, S.lohagadFort, S.dinosaurPark],
  },
  {
    id: "premium",
    name: "Premium Deluxe Sightseeing",
    duration: "2 days · 5 + 6 hours",
    tagline: "Everything, at a relaxed pace over two days.",
    price: { sedan: 4000, suv: 4500, bus: [9000, 11000] },
    days: [
      { label: "Day 1 · 5 hours", stops: core },
      { label: "Day 2 · 6 hours", stops: [S.bhajaOrKarla, S.lohagadFort, S.pawnaLake, S.dinosaurPark] },
    ],
  },
];

/** Good-to-know notes shown under the packages */
export const packageNotes = [
  "Toll & parking included in packages",
  "Extra hours / waiting: ₹250–500 per hour",
  "Extra requirements are charged extra",
  "Entry tickets, boating & food paid separately",
  "Experienced local drivers",
  "Sedan = any 5-seater · SUV = any 7-seater (Ertiga, Innova Crysta)",
  "All types of taxis, tempo travellers & buses",
  "Advance booking available",
];

export type PackageId = TourPackage["id"];
export const packageIds = packages.map((p) => p.id) as [PackageId, ...PackageId[]];

export const getPackage = (id: string) => packages.find((p) => p.id === id);
export const allStops = (p: TourPackage) => p.stops ?? p.days?.flatMap((d) => d.stops) ?? [];
export const stopCount = (p: TourPackage) => allStops(p).length;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const priceFor = (p: TourPackage, tier: VehicleTier) =>
  tier === "bus" ? `${inr(p.price.bus[0])}–${p.price.bus[1].toLocaleString("en-IN")}` : inr(p.price[tier]);

/** Cheapest package price (Sedan), e.g. "₹1,850" */
export const packagesFrom = inr(Math.min(...packages.map((p) => p.price.sedan)));

/** data/extras.ts slugs that a package (by id) already includes */
export const includedExtras = (id: string): string[] => {
  const p = getPackage(id);
  return p ? allStops(p).flatMap((s) => (s.extra ? [s.extra] : [])) : [];
};

/** Packages that include a given /places/ page */
export const packagesWithPlace = (slug: string) => packages.filter((p) => allStops(p).some((s) => s.slug === slug));

/** Booking-form vehicle label (lib/booking vehicleOptions) or fleet id → package price tier */
export function tierForVehicle(vehicle: string): VehicleTier | null {
  const v = vehicle.toLowerCase();
  if (v.startsWith("sedan")) return "sedan";
  if (v.startsWith("suv") || v.startsWith("muv") || v.includes("innova") || v.includes("crysta")) return "suv"; // all 7-seaters
  if (v.startsWith("tempo") || v.includes("bus")) return "bus";
  return null;
}
