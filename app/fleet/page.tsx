import type { Metadata } from "next";
import { Check, Snowflake, ShieldCheck, Sparkles, Languages } from "lucide-react";
import { fleet } from "@/data/fleet";
import { business } from "@/config/business";
import { PageHero } from "@/components/sections/PageHero";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { VehicleArt } from "@/components/home/VehicleArt";
import { SectionHeading } from "@/components/ui/Bits";
import { Stagger, StaggerItem } from "@/components/ui/Motion";
import { TLink } from "@/components/ui/TLink";
import { CTABand } from "@/components/home/Trust";
import { bookingHref } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/fleet/" },
  title: "Our Fleet — Sedans, SUVs, Innova, Tempo Travellers & AC Buses",
  description: "Clean, air-conditioned sedans, SUVs, Innova Crysta, tempo travellers and AC buses with professional drivers for Lonavala sightseeing, transfers and outstation tours.",
};

const promises = [
  { icon: Snowflake, title: "Air-conditioned", text: "Every vehicle, every trip — AC is included in the fare." },
  { icon: Sparkles, title: "Clean & checked", text: "Cleaned before every ride and checked for long drives." },
  { icon: Languages, title: "Local drivers", text: `Professional, ${business.driverLanguages.join(" & ")} speaking, and they know every bend.` },
  { icon: ShieldCheck, title: "Right-sized", text: "We match the vehicle to your group and luggage — no squeezing in." },
];

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Our fleet"
        title={"The right ride\nfor *every* group."}
        intro="From a cosy sedan for two to an AC bus for the whole family — always clean, always air-conditioned, always with a professional driver."
        image="places/rajmachi-point"
        crumbs={[{ href: "/fleet/", label: "Fleet" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Choose your vehicle" title={"Five ways to *travel* together."} />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {fleet.map((v) => (
              <StaggerItem key={v.id}>
                <TLink
                  href={bookingHref({ vehicle: v.name })}
                  className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-forest-900/10 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(16,57,42,0.5)]"
                >
                  <div className="relative bg-gradient-to-b from-forest-100 to-sand px-6 pb-4 pt-10">
                    <VehicleArt kind={v.id} className="w-full transition-transform duration-700 ease-out-expo group-hover:translate-x-3" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-marigold-700">{v.seats}</p>
                    <h3 className="mt-1 text-3xl font-medium text-forest-900">{v.name}</h3>
                    <p className="mt-1 text-sm text-ink/50">{v.examples}</p>
                    <ul className="mt-5 space-y-2 text-sm text-ink/70">
                      <li className="flex gap-2">
                        <Check className="h-4 w-4 text-forest-500" /> Best for {v.bestFor.toLowerCase()}
                      </li>
                      {v.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <Check className="h-4 w-4 text-forest-500" /> {f}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto pt-6 text-sm font-semibold text-forest-800 underline-offset-4 group-hover:underline">Request this vehicle →</span>
                  </div>
                </TLink>
              </StaggerItem>
            ))}
            <StaggerItem>
              <div className="flex h-full flex-col justify-between rounded-[30px] bg-forest-900 p-8 text-cream">
                <p className="font-display text-3xl leading-tight">
                  Bigger group? <span className="italic text-marigold-400">We&apos;ll arrange it.</span>
                </p>
                <p className="mt-4 text-cream/70">Multiple cars, tempo travellers or buses — tell us the headcount and we&apos;ll plan the convoy.</p>
                <TLink href={bookingHref({ trip: "group" })} className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-marigold-500 px-6 font-semibold text-forest-950">
                  Plan a group trip
                </TLink>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <FleetShowcase showHeading={false} />

      <section className="py-24">
        <div className="container-x">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-[26px] bg-sand p-6">
                  <Icon className="h-7 w-7 text-forest-700" strokeWidth={1.5} />
                  <h3 className="mt-4 text-xl font-medium text-forest-900">{title}</h3>
                  <p className="mt-2 text-sm text-ink/60">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CTABand />
    </>
  );
}
