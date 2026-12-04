import type { Metadata } from "next";
import { Check, PlaneTakeoff, TrainFront, BusFront } from "lucide-react";
import { services } from "@/data/services";
import { airports } from "@/lib/booking";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { Journeys } from "@/components/home/Sections";
import { HowItWorks, CTABand } from "@/components/home/Trust";
import { bookingHref, cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/services/" },
  title: "Services — Sightseeing, Airport Transfers, One Way, Round Trip & Outstation Tours",
  description:
    "Lonavala local sightseeing, Pune / Mumbai / Navi Mumbai airport transfers, railway & bus station pickups, one-way and round trips, family, corporate and group tours, and customised packages across India.",
};

const imagery: Record<string, string> = {
  sightseeing: "places/tiger-point",
  outstation: "nearby/lohagad-fort",
  "one-way-round-trip": "places/rajmachi-point",
  airport: "hero/hero",
  groups: "places/bhushi-dam",
  custom: "nearby/pawna-lake",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={"One team for\n*every* journey."}
        intro="Sightseeing, transfers, road trips and group tours — clean AC vehicles and local drivers who know every road."
        image="places/rajmachi-point"
        crumbs={[{ href: "/services/", label: "Services" }]}
      />

      <div className="py-12 sm:py-20">
        {services.map((s, i) => {
          const Icon = s.icon;
          const flip = i % 2 === 1;
          return (
            <section key={s.id} id={s.id} className="scroll-mt-24 py-12 sm:py-16">
              <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal x={flip ? 40 : -40} y={0} className={cn(flip && "lg:order-2")}>
                  <div className="group relative aspect-[5/4] overflow-hidden rounded-[36px] bg-forest-900">
                    <Photo src={imagery[s.id]} alt={s.title} sizes="(min-width:1024px) 50vw, 100vw" className="transition duration-[1.4s] ease-out-expo group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                    <span className="absolute bottom-6 left-6 grid h-16 w-16 place-items-center rounded-2xl bg-cream text-forest-800 shadow-xl">
                      <Icon className="h-8 w-8" strokeWidth={1.5} />
                    </span>
                    <span className="absolute right-6 top-6 font-display text-6xl italic text-cream/80">0{i + 1}</span>
                  </div>
                </Reveal>
                <div>
                  <Reveal>
                    <h2 className="text-4xl font-medium tracking-tight text-forest-900 sm:text-5xl">{s.title}</h2>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <p className="mt-5 text-lg leading-relaxed text-ink/65">{s.description}</p>
                  </Reveal>
                  <Reveal delay={0.14}>
                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-forest-900 shadow-[0_10px_30px_-20px_rgba(16,57,42,0.4)]">
                          <Check className="h-4 w-4 shrink-0 text-marigold-600" /> {p}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  {s.id === "airport" && (
                    <Reveal delay={0.18}>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {airports.map((a) => (
                          <span key={a} className="inline-flex items-center gap-2 rounded-full border border-forest-900/15 px-3 py-1.5 text-xs font-medium text-forest-800">
                            {a.includes("Railway") ? <TrainFront className="h-3.5 w-3.5" /> : a.includes("Bus") ? <BusFront className="h-3.5 w-3.5" /> : <PlaneTakeoff className="h-3.5 w-3.5" />}
                            {a}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  )}
                  <Reveal delay={0.2}>
                    <div className="mt-8">
                      <Button href={bookingHref({ trip: s.trip })} variant="dark">
                        Book {s.title.split(" ")[0].toLowerCase() === "family," ? "a group tour" : s.title.toLowerCase()}
                      </Button>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="bg-sand">
        <HowItWorks />
      </div>
      <Journeys />
      <CTABand />
    </>
  );
}
