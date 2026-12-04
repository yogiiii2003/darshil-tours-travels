import { Hero } from "@/components/home/Hero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { PlacesScroller } from "@/components/home/PlacesScroller";
import { ClassicDay } from "@/components/home/ClassicDay";
import { Extras, Journeys } from "@/components/home/Sections";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { WhyUs, HowItWorks, Reviews, CTABand } from "@/components/home/Trust";
import { FAQ } from "@/components/home/FAQ";
import { Marquee } from "@/components/ui/Bits";
import type { Metadata } from "next";
import { places } from "@/data/places";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="relative -mt-px bg-cream py-6">
        <Marquee
          className="font-display text-2xl italic text-forest-800/80 sm:text-3xl"
          items={["Free pickup in Lonavala", ...places.map((p) => p.name), "Airport transfers", "Outstation across India", "AC buses for groups"]}
        />
      </div>
      <ServicesGrid />
      <PlacesScroller />
      <ClassicDay />
      <Extras />
      <FleetShowcase />
      <Journeys />
      <WhyUs />
      <HowItWorks />
      <Reviews />
      <FAQ />
      <CTABand />
    </>
  );
}
