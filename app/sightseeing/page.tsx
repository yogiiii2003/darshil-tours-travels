import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ClassicDay } from "@/components/home/ClassicDay";
import { Extras } from "@/components/home/Sections";
import { FAQ } from "@/components/home/FAQ";
import { CTABand } from "@/components/home/Trust";
import { TripBuilder } from "@/components/sections/TripBuilder";
import { SectionHeading } from "@/components/ui/Bits";
import { Button } from "@/components/ui/Button";
import { business } from "@/config/business";
import { bookingHref } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/sightseeing/" },
  title: "Lonavala & Khandala Sightseeing Tour — All 9 Places in 4–5 Hours",
  description: `Bhushi Dam, Tiger Point, Lonavala Lake, Rajmachi Point, Sunset Point, Khandala Lake boating, Mapro Garden, Wax Museum and Narayani Dham — all in one day${business.startingPrice ? ` from ₹${business.startingPrice}` : ""}. Free pickup in Lonavala & Khandala.`,
};

export default function SightseeingPage() {
  return (
    <>
      <PageHero
        eyebrow="Lonavala & Khandala sightseeing"
        title={"All 9 places.\nOne *easy* day."}
        intro={`Lakes, waterfalls, cliff-top viewpoints, a marble temple and strawberry cream — in about 4–5 relaxed hours${business.startingPrice ? `, starting from ₹${business.startingPrice}` : ""}. Free pickup in Lonavala & Khandala.`}
        image="places/bhushi-dam"
        crumbs={[{ href: "/sightseeing/", label: "Sightseeing" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={bookingHref({ trip: "sightseeing", plan: "classic" })} size="lg">
            Book the Classic Day
          </Button>
          <Button href="#builder" variant="glass" size="lg">
            Build my own day
          </Button>
        </div>
      </PageHero>

      <ClassicDay showHeading={false} />

      <section id="builder" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Trip builder"
            title={"Build *your* Lonavala day."}
            intro="Tap the places you'd like to see. We'll estimate the time and send your plan straight to the booking form."
          />
          <div className="mt-12">
            <TripBuilder />
          </div>
        </div>
      </section>

      <div className="bg-sand">
        <Extras />
      </div>
      <FAQ />
      <CTABand />
    </>
  );
}
