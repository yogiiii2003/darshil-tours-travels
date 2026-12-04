import { z } from "zod";
import { business } from "@/config/business";
import { getPackage, packageIds, priceFor, tierForVehicle, vehicleTiers, type PackageId } from "@/data/packages";
import { suggestVehicle } from "@/data/fleet";

export const tripTypes = [
  { id: "sightseeing", label: "Local Sightseeing", hint: "Lonavala & Khandala places" },
  { id: "one-way", label: "One Way", hint: "Drop to any city" },
  { id: "round-trip", label: "Round Trip", hint: "There and back" },
  { id: "airport", label: "Airport / Station", hint: "Pickup or drop" },
  { id: "outstation", label: "Outstation Tour", hint: "Anywhere in India" },
  { id: "group", label: "Family / Corporate / Group", hint: "Any group size" },
  { id: "custom", label: "Custom Package", hint: "Build your own" },
] as const;

export type TripType = (typeof tripTypes)[number]["id"];
export const tripLabel = (id: string) => tripTypes.find((t) => t.id === id)?.label ?? id;

export const airports = [
  "Pune Airport",
  "Mumbai Airport (T1)",
  "Mumbai Airport (T2)",
  "Navi Mumbai Airport",
  "Railway station",
  "Bus station",
] as const;

export const vehicleOptions = ["Help me choose", "Sedan", "SUV / MUV", "Innova / Crysta", "Tempo Traveller", "AC Bus"] as const;

/** Sightseeing plan: one of the packages in data/packages.ts, or "custom" (pick your own places) */
export type Plan = PackageId | "custom";
export const planIds = [...packageIds, "custom"] as [Plan, ...Plan[]];

const phoneRegex = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

export const bookingSchema = z
  .object({
    tripType: z.enum(tripTypes.map((t) => t.id) as [TripType, ...TripType[]]),
    plan: z.enum(planIds),
    places: z.array(z.string()),
    extras: z.array(z.string()),
    airportDirection: z.enum(["pickup", "drop"]),
    airport: z.string(),
    flight: z.string().max(40),
    pickup: z.string().trim().min(2, "Where should we pick you up?"),
    drop: z.string().trim(),
    date: z.string().min(1, "Choose your travel date"),
    time: z.string(),
    returnDate: z.string(),
    passengers: z.number().int().min(1).max(200),
    vehicle: z.string(),
    name: z.string().trim().min(2, "Please tell us your name"),
    phone: z.string().trim().regex(phoneRegex, "Enter a valid 10-digit mobile number"),
    email: z.union([z.literal(""), z.string().trim().email("That email doesn't look right")]),
    contactVia: z.enum(["whatsapp", "call"]),
    message: z.string().max(1000),
    company: z.string(), // honeypot — real people leave it empty
  });

export type Booking = z.infer<typeof bookingSchema>;

export const needsDrop = (t: TripType) => ["one-way", "round-trip", "outstation", "airport"].includes(t);
export const needsReturn = (t: TripType) => ["round-trip", "outstation"].includes(t);

/** Rules that depend on the trip type (checked per step by the form) */
export function conditionalErrors(v: Booking): { path: keyof Booking; message: string }[] {
  const errs: { path: keyof Booking; message: string }[] = [];
  if (needsDrop(v.tripType) && v.drop.trim().length < 2) errs.push({ path: "drop", message: "Where are you going?" });
  if (v.tripType === "sightseeing" && v.plan === "custom" && v.places.length === 0 && v.extras.length === 0)
    errs.push({ path: "places", message: "Pick at least one place, or choose a package" });
  if (v.tripType === "airport" && !v.airport) errs.push({ path: "airport", message: "Which airport or station?" });
  return errs;
}

export const stepFields: (keyof Booking)[][] = [
  ["tripType", "plan", "places", "extras", "airportDirection", "airport", "flight"],
  ["pickup", "drop", "date", "time", "returnDate", "passengers", "vehicle"],
  ["name", "phone", "email", "contactVia", "message", "company"],
];

export const bookingDefaults: Booking = {
  tripType: "sightseeing",
  plan: "full",
  places: [],
  extras: [],
  airportDirection: "pickup",
  airport: "",
  flight: "",
  pickup: "",
  drop: "",
  date: "",
  time: "",
  returnDate: "",
  passengers: 2,
  vehicle: "Help me choose",
  name: "",
  phone: "",
  email: "",
  contactVia: "whatsapp",
  message: "",
  company: "",
};

/**
 * Package price for the chosen vehicle, e.g. "Sedan ₹2,550" or "Bus ₹4,500–6,000".
 * "Help me choose" uses the vehicle we'd suggest for the group size.
 * Returns "" when there's no fixed package price (custom plan, Innova, other trips).
 */
export function packageFare(b: Pick<Booking, "tripType" | "plan" | "vehicle" | "passengers">) {
  const pkg = b.tripType === "sightseeing" ? getPackage(b.plan) : undefined;
  if (!pkg) return "";
  const tier = tierForVehicle(b.vehicle === vehicleOptions[0] ? suggestVehicle(b.passengers).id : b.vehicle);
  if (!tier) return "";
  return `${vehicleTiers.find((t) => t.id === tier)!.label} ${priceFor(pkg, tier)}`;
}

/** "Deluxe Sightseeing · 6 hours · Sedan ₹2,550" or "Custom places" */
export function planLabel(b: Pick<Booking, "tripType" | "plan" | "vehicle" | "passengers">) {
  const pkg = getPackage(b.plan);
  if (!pkg) return "Custom places";
  return [pkg.name, pkg.duration, packageFare(b)].filter(Boolean).join(" · ");
}

const fmtDate = (d: string) =>
  d ? new Date(d + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";

/** Human-readable lines used in WhatsApp + email */
export function bookingLines(b: Booking, placeName: (slug: string) => string, extraName: (slug: string) => string) {
  const lines: [string, string][] = [["Trip", tripLabel(b.tripType)]];
  if (b.tripType === "sightseeing") {
    lines.push([b.plan === "custom" ? "Plan" : "Package", planLabel(b)]);
    if (b.plan === "custom" && b.places.length) lines.push(["Places", b.places.map(placeName).join(", ")]);
  }
  if (b.extras.length) lines.push(["Extra places", b.extras.map(extraName).join(", ")]);
  if (b.tripType === "airport") {
    lines.push([b.airportDirection === "pickup" ? "Pickup from" : "Drop to", b.airport]);
    if (b.flight) lines.push(["Flight / train no.", b.flight]);
  }
  lines.push(["Pickup", b.pickup]);
  if (b.drop) lines.push(["Drop", b.drop]);
  lines.push(["Date", [fmtDate(b.date), b.time].filter(Boolean).join(" at ")]);
  if (b.returnDate) lines.push(["Return", fmtDate(b.returnDate)]);
  lines.push(["Passengers", String(b.passengers)]);
  lines.push(["Vehicle", b.vehicle]);
  lines.push(["Name", b.name]);
  lines.push(["Mobile", b.phone]);
  if (b.email) lines.push(["Email", b.email]);
  lines.push(["Contact me via", b.contactVia === "whatsapp" ? "WhatsApp" : "Phone call"]);
  if (b.message) lines.push(["Notes", b.message]);
  return lines;
}

/**
 * Every booking detail as its own EmailJS template variable.
 * Empty values are "" so {{#var}}…{{/var}} blocks in the template hide them.
 * The ready-made template is in docs/emailjs-template.html.
 */
export function emailParams(b: Booking, lines: [string, string][], placeName: (slug: string) => string, extraName: (slug: string) => string) {
  const digits = b.phone.replace(/\D/g, "").slice(-10);
  const when = [fmtDate(b.date), b.time].filter(Boolean).join(" at ");
  const hello = `Hi ${b.name}, this is ${business.name} about your ${tripLabel(b.tripType).toLowerCase()} booking on ${when}.`;
  return {
    customer_name: b.name,
    customer_phone: b.phone,
    customer_email: b.email,
    reply_to: b.email || business.email, // never empty: falls back to our own inbox when the customer skips email
    customer_whatsapp: `https://wa.me/91${digits}?text=${encodeURIComponent(hello)}`,
    customer_call: `tel:+91${digits}`,
    contact_via: b.contactVia === "whatsapp" ? "WhatsApp" : "Phone call",
    trip_type: tripLabel(b.tripType),
    plan: b.tripType === "sightseeing" ? planLabel(b) : "",
    places: b.tripType === "sightseeing" && b.plan === "custom" ? b.places.map(placeName).join(", ") : "",
    extras: b.extras.map(extraName).join(", "),
    airport: b.tripType === "airport" && b.airport ? `${b.airportDirection === "pickup" ? "Pickup from" : "Drop to"} ${b.airport}` : "",
    flight: b.tripType === "airport" ? b.flight : "",
    pickup: b.pickup,
    drop: b.drop,
    travel_date: when,
    return_date: b.returnDate ? fmtDate(b.returnDate) : "",
    passengers: String(b.passengers),
    vehicle: b.vehicle,
    notes: b.message.trim(),
    summary: lines.map(([k, v]) => `${k}: ${v}`).join("\n"),
    submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }),
  };
}

export function whatsappMessage(lines: [string, string][]) {
  return [`Hi! I'd like to book a trip 🚗`, "", ...lines.map(([k, v]) => `*${k}:* ${v}`)].join("\n");
}
