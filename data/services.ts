import {
  MountainSnow,
  Route,
  Repeat2,
  PlaneTakeoff,
  UsersRound,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { TripType } from "@/lib/booking";

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  trip: TripType;
  accent: string;
};

export const services: Service[] = [
  {
    id: "sightseeing",
    title: "Local Sightseeing",
    short: "All 9 classic Lonavala–Khandala places in 4–5 hours — or your own custom list.",
    description:
      "Our Classic Lonavala Day covers all 9 favourite spots in 4–5 relaxed hours. Want only viewpoints, only family spots, or a few extra places? We shape the plan around you.",
    points: ["All 9 places in 4–5 hrs", "Free pickup anywhere in Lonavala & Khandala", "Driver doubles as your local guide", "Fully customisable route"],
    icon: MountainSnow,
    trip: "sightseeing",
    accent: "from-emerald-400/30 to-teal-500/10",
  },
  {
    id: "outstation",
    title: "Outstation Tours",
    short: "Lonavala to anywhere in India — Mahabaleshwar, Shirdi, Goa, Tirupati and beyond.",
    description:
      "Weekend escapes or long pilgrimages — we've driven groups all the way from Lonavala to Tirupati and Bengaluru. Tell us where, and we'll plan the road.",
    points: ["Pan-India trips", "Multi-day tours", "Pilgrimage & holiday routes", "Cars, tempo travellers & AC buses"],
    icon: Route,
    trip: "outstation",
    accent: "from-amber-300/30 to-orange-400/10",
  },
  {
    id: "one-way-round-trip",
    title: "One Way & Round Trips",
    short: "Drop-only or there-and-back rides between Lonavala, Pune, Mumbai and any city.",
    description:
      "Need just a drop to Pune or Mumbai? Or a return trip with the car waiting for you? Pick one-way or round trip — same clean car, same professional driver.",
    points: ["One-way drops", "Round trips with waiting", "Mumbai, Pune & every city", "Book a day ahead"],
    icon: Repeat2,
    trip: "one-way",
    accent: "from-sky-300/30 to-cyan-500/10",
  },
  {
    id: "airport",
    title: "Airport & Station Transfers",
    short: "Pickups & drops for every airport, railway and bus station — on time, 24×7.",
    description:
      "Early-morning flight or a midnight train — we're up. Pickups and drops for Pune, Mumbai and Navi Mumbai airports plus railway and bus stations.",
    points: ["All airports covered", "Railway & bus stations", "24×7 — any hour", "Driver tracks your timing"],
    icon: PlaneTakeoff,
    trip: "airport",
    accent: "from-indigo-300/30 to-violet-500/10",
  },
  {
    id: "groups",
    title: "Family, Corporate & Group Tours",
    short: "Family holidays, team outings, wedding guests and pilgrim groups — all arranged.",
    description:
      "From a family of four to a full busload — we arrange the right vehicles so everyone travels together and comfortably, with drivers who know the way.",
    points: ["Family holidays", "Team outings & events", "Wedding & function guests", "Tempo travellers & AC buses"],
    icon: UsersRound,
    trip: "group",
    accent: "from-rose-300/30 to-pink-500/10",
  },
  {
    id: "custom",
    title: "Customised Packages",
    short: "Your dates, your places, your pace — we build the trip around you.",
    description:
      "Mix sightseeing with a drop to the airport, add Karla Caves or Pawna Lake, or plan a multi-day road trip. Tell us your idea; we'll make it work.",
    points: ["Any combination of services", "Add nearby places", "Multi-day road trips", "Plans for every budget"],
    icon: Sparkles,
    trip: "custom",
    accent: "from-lime-300/30 to-emerald-500/10",
  },
];
