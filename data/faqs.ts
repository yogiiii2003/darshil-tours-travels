import { getPackage, priceFor } from "@/data/packages";

const full = getPackage("full")!;

export const faqs = [
  {
    q: "What's included in the fare?",
    a: "Our sightseeing package prices are per vehicle and include fuel, the driver, AC, toll and parking. Entry tickets, boating and food are paid separately, and any extra requirement is charged extra. For transfers and outstation trips, toll and parking are extra.",
  },
  {
    q: "How long does the Lonavala sightseeing tour take?",
    a: "Our packages run from 5 hours (Full Sightseeing, 10 places) to 8 hours (Super Deluxe, 13 places), plus a 2-day Premium Deluxe tour. You can also pick only the places you want.",
  },
  {
    q: "How much does Lonavala sightseeing cost?",
    a: `Our Full Sightseeing package (5 hours) is ${priceFor(full, "sedan")} for a Sedan (any 5-seater car), ${priceFor(full, "suv")} for an SUV (any 7-seater, like Ertiga or Innova Crysta) and ${priceFor(full, "bus")} for a 14, 17 or 20-seater bus. Prices are per vehicle, with toll and parking included. See all five packages on the Sightseeing page.`,
  },
  {
    q: "Can I add places like Karla Caves, Lohagad or Pawna Lake?",
    a: "Yes. Karla or Bhaja Caves are in our Deluxe package, and Lohagad Fort, Bhaja Caves and Pawna Lake are in the Lohagad, Super Deluxe and Premium Deluxe packages. You can also add places to your own plan at an extra charge depending on distance.",
  },
  {
    q: "Do you do airport and station transfers?",
    a: "Yes, for all airports — Pune, Mumbai and Navi Mumbai — plus railway and bus stations, 24×7.",
  },
  {
    q: "Do you go outstation?",
    a: "Yes — anywhere in India, one way or round trip. We've recently driven a group of 17 in an AC bus from Lonavala to Tirupati and Bengaluru.",
  },
  {
    q: "Can I book in advance?",
    a: "Yes, advance booking is available, and it's the best way to get the vehicle you want. A day before is usually fine, subject to availability. For weekends, holidays and the monsoon season, book a little earlier.",
  },
  {
    q: "What if my plans change?",
    a: "Just inform us in advance on call or WhatsApp and we'll adjust or reschedule.",
  },
  {
    q: "Are extra hours or kilometres charged?",
    a: "If the trip runs past the package time, extra hours or waiting are charged at ₹250–500 per hour. Any extra requirement is charged extra, and your driver will tell you before anything is added.",
  },
  {
    q: "Which languages do your drivers speak?",
    a: "Our drivers speak Hindi and Marathi, know Lonavala inside-out, and happily double as your local guide.",
  },
];
