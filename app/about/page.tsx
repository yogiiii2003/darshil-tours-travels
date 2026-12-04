import type { Metadata } from "next";
import { Heart, Clock3, Receipt, Compass, Phone } from "lucide-react";
import { business, links } from "@/config/business";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, WhatsAppIcon } from "@/components/ui/Bits";
import { Button } from "@/components/ui/Button";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { HowItWorks, CTABand } from "@/components/home/Trust";

export const metadata: Metadata = {
  alternates: { canonical: "/about/" },
  title: "About Us",
  description: `${business.name} is a Lonavala-based travel team offering sightseeing, transfers and outstation tours with local drivers who double as guides.`,
};

const values = [
  { icon: Receipt, title: "Honest fares", text: "Clear per-vehicle package prices with toll and parking included. We confirm the fare and vehicle with you before the trip." },
  { icon: Compass, title: "Local know-how", text: "We live here. We know when the mist rolls in, where the queues are, and which chai stall is worth the stop." },
  { icon: Clock3, title: "Always on", text: "Sunrise drives, late-night airport runs, last-minute plans — we're reachable 24×7." },
  { icon: Heart, title: "Your pace", text: "Every plan bends around you: stop longer, skip a place, add a fort. It's your day." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={"Born in the hills,\n*driven* by you."}
        intro={`${business.name} is a Lonavala-based travel team. We show travellers the Sahyadris the way locals know them — and drive them anywhere in India after that.`}
        image="places/lonavala-lake"
        crumbs={[{ href: "/about/", label: "About" }]}
      />

      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[36px]">
                <Photo src="places/sunset-point" alt="Golden hour over the Sahyadri hills" sizes="(min-width:1024px) 45vw, 100vw" />
              </div>
            </Reveal>
            <Reveal delay={0.2} className="absolute -bottom-8 -right-4 w-56 sm:-right-8 sm:w-64">
              <div className="rounded-[28px] bg-forest-900 p-6 text-cream shadow-2xl">
                <Counter value={business.tripsCompleted} className="font-display text-6xl text-marigold-400" />
                <p className="mt-1 text-sm text-cream/70">happy trips across Lonavala, Maharashtra & beyond</p>
              </div>
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow="Our story" title={"Local roads.\n*Honest* rides."} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">
                We started with a simple idea: visitors to Lonavala deserve more than a taxi — they deserve a local who shows them the best of the hills, on time and at a fair price.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">
                Today we run sightseeing days, airport and station transfers, and long road trips — from 5-hour Lonavala sightseeing packages to a 17-person AC bus pilgrimage to Tirupati and Bengaluru. Our drivers speak {business.driverLanguages.join(" and ")}, double as guides, and treat every guest like family.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">
                Every fare includes fuel, driver allowance and AC, and we confirm it with you before the trip, so there are <span className="font-semibold text-forest-900">no surprises on the day.</span>
              </p>
            </Reveal>

          </div>
        </div>
      </section>

      {business.ownerName && <Founder />}

      <section className="bg-sand py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="What we stand for" title={"Four *promises*\non every trip."} />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
            {values.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-[28px] bg-cream p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-marigold-500 text-forest-950">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-2xl font-medium text-forest-900">{title}</h3>
                  <p className="mt-2 text-ink/60">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <HowItWorks />
      <CTABand />
    </>
  );
}

/** "Meet the founder" — photo at assets/photos/team/owner.jpg, name in config/business.ts */
function Founder() {
  const firstName = business.ownerName.split(" ")[0];
  const chips = [`${business.tripsCompleted} trips`, "Advance booking available", business.hours];
  return (
    <section id="founder" className="grain relative overflow-hidden bg-forest-950 py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-marigold-500/10 blur-3xl" aria-hidden />
      <div className="container-x relative grid gap-14 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-20">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[360px] lg:max-w-[420px]">
            <div className="absolute -inset-2 -rotate-2 rounded-[40px] sm:-inset-3 sm:-rotate-3 border border-marigold-400/30" aria-hidden />
            <div className="relative aspect-[2/3] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
              <Photo
                src="team/owner"
                alt={`${business.ownerName}, founder of ${business.name}`}
                sizes="(min-width:1024px) 420px, 360px"
                style={{ objectPosition: "50% 90%" }}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-950/85 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-display text-2xl">{business.ownerName}</p>
                <p className="text-sm text-cream/70">Founder · {business.name}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading dark eyebrow="Meet the founder" title={`Hi, I'm *${firstName}.*`} />
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">
              I&apos;ve always loved to explore: new roads, new places and, most of all, new people. Every trip
              brings a different story, and I enjoy being part of it. That love for travel is exactly why I
              started {business.name}.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-lg leading-relaxed text-cream/75">
              So when you ride with us, I want it to feel like travelling with a friend who knows the way: on
              time, honest about the fare, and always happy to stop wherever the view is worth it.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 font-display text-3xl italic text-marigold-400">See you on the road!</p>
            <p className="mt-1 text-sm text-cream/55">{business.ownerName}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-full border border-cream/15 px-4 py-1.5 text-sm text-cream/80">
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={links.whatsapp("Hi! I'd like to plan a trip.")} external arrow={false} icon={<WhatsAppIcon className="h-5 w-5" />}>
                Plan a trip with us
              </Button>
              <Button href={links.call} variant="glass" arrow={false} icon={<Phone className="h-4 w-4" />}>
                {business.phoneDisplay}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
