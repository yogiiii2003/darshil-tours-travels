export type VehicleKind = "sedan" | "suv" | "muv" | "tempo" | "bus";

export type Vehicle = {
  id: VehicleKind;
  name: string;
  examples: string;
  seats: string;
  bestFor: string;
  features: string[];
  /** Passenger range used to suggest this vehicle in the booking form */
  fits: [number, number];
};

export const fleet: Vehicle[] = [
  {
    id: "sedan",
    name: "Sedan",
    examples: "Swift Dzire · Etios · Aura or similar",
    seats: "Up to 4 guests",
    bestFor: "Couples & small families",
    features: ["AC", "Comfortable boot space", "Smooth city & ghat rides"],
    fits: [1, 4],
  },
  {
    id: "suv",
    name: "SUV / MUV",
    examples: "Ertiga · Carens · XL6 or similar",
    seats: "Up to 6–7 guests",
    bestFor: "Families & friends",
    features: ["AC", "Extra legroom", "Great for monsoon roads"],
    fits: [5, 6],
  },
  {
    id: "muv",
    name: "Innova / Crysta",
    examples: "Toyota Innova · Innova Crysta",
    seats: "Up to 7 guests",
    bestFor: "Premium family trips & long drives",
    features: ["AC", "Captain-seat comfort", "Ideal for outstation"],
    fits: [5, 7],
  },
  {
    id: "tempo",
    name: "Tempo Traveller",
    examples: "Force Traveller — 12 to 17 seats",
    seats: "12–17 guests",
    bestFor: "Big families & group tours",
    features: ["AC", "Push-back seats", "Room for luggage"],
    fits: [8, 17],
  },
  {
    id: "bus",
    name: "AC Bus",
    examples: "Mini & full-size AC coaches",
    seats: "Large groups",
    bestFor: "Pilgrimages, weddings & events",
    features: ["AC", "Comfortable coach seating", "Long-distance ready"],
    fits: [18, 999],
  },
];

export const suggestVehicle = (passengers: number): Vehicle =>
  fleet.find((v) => passengers >= v.fits[0] && passengers <= v.fits[1]) ?? fleet[0];
