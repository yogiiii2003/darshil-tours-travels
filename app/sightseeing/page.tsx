import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ClassicDay } from "@/components/home/ClassicDay";
import { Packages } from "@/components/home/Packages";
import { Extras } from "@/components/home/Sections";
import { FAQ } from "@/components/home/FAQ";
import { CTABand } from "@/components/home/Trust";
import { TripBuilder } from "@/components/sections/TripBuilder";
import { SectionHeading } from "@/components/ui/Bits";
import { Button } from "@/components/ui/Button";
import { packagesFrom } from "@/data/packages";

export const metadata: Metadata = {
  alternates: { canonical: "/sightseeing/" },
  title: `Lonavala & Khandala Sightseeing Packages — from ${packagesFrom}`,
  description: `5 Lonavala & Khandala sightseeing packages from ${packagesFrom}: Lonavala Lake, Bhushi Dam, Lions Point, Wax Museum, Narayani Dham, Khandala Lake boating, Lohagad Fort, Karla & Bhaja Caves and more. Toll & parking included. Advance booking available.`,
};

export default function SightseeingPage() {
  return (
    <>
      <PageHero
        eyebrow="Lonavala & Khandala sightseeing"
        title={"Five packages.\nOne *easy* day out."}
        intro={`Lakes, waterfalls, viewpoints, caves and forts — in 5-hour to 2-day packages from ${packagesFrom}. Toll & parking included, and advance booking is available.`}
        image="places/bhushi-dam"
        crumbs={[{ href: "/sightseeing/", label: "Sightseeing" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#packages" size="lg">
            See the packages
          </Button>
          <Button href="#builder" variant="glass" size="lg">
            Build my own day
          </Button>
        </div>
      </PageHero>

      <Packages showHeading={false} />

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

      <ClassicDay />
      <Extras />
      <FAQ />
      <CTABand />
    </>
  );
}
