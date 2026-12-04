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
import { packagesFrom } from "@/data/packages";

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
    short: `Five Lonavala–Khandala sightseeing packages from ${packagesFrom}, or your own custom list.`,
    description:
      "Choose from five packages, from a 5-hour Lonavala loop to a relaxed 2-day tour with Lohagad Fort, Bhaja Caves and Pawna Lake. Want only viewpoints, only family spots, or a few extra places? We shape the plan around you.",
    points: ["5 packages, from 5 hours to 2 days", "Toll & parking included", "Driver doubles as your local guide", "Fully customisable route"],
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
