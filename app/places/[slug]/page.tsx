import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, Lightbulb, Sparkles, UsersRound, Check } from "lucide-react";
import { places, getPlace } from "@/data/places";
import { business } from "@/config/business";
import { PageHero } from "@/components/sections/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { TLink } from "@/components/ui/TLink";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { CTABand } from "@/components/home/Trust";
import { bookingHref } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPlace((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name}, Lonavala — ${p.tagline}`,
    alternates: { canonical: `/places/${p.slug}/` },
    description: `${p.short} Visit ${p.name} on our Classic Lonavala Day sightseeing tour — free pickup and a local driver-guide.`,
    openGraph: { images: [`/images/${p.image}-960.webp`] },
  };
}

export default async function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlace((await params).slug);
  if (!p) notFound();
  const idx = places.findIndex((x) => x.slug === p.slug);
  const prev = places[(idx - 1 + places.length) % places.length];
  const next = places[(idx + 1) % places.length];
  const facts = [
    { icon: CalendarDays, label: "Best time", value: p.bestTime },
    { icon: Clock3, label: "Time to spend", value: p.timeToSpend },
    { icon: UsersRound, label: "Ideal for", value: p.idealFor },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Stop ${p.order} of 9 · ${p.kind}`}
        title={`${p.name.split(" ").slice(0, -1).join(" ")} *${p.name.split(" ").slice(-1)[0]}*`.trim()}
        intro={p.short}
        image={p.image}
        crumbs={[
          { href: "/sightseeing/", label: "Sightseeing" },
          { href: `/places/${p.slug}/`, label: p.name },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={bookingHref({ trip: "sightseeing", plan: "classic" })} size="lg">
            Book the Classic Day
          </Button>
          <Button href={bookingHref({ trip: "sightseeing", plan: "custom", places: p.slug })} variant="glass" size="lg">
            Just this place
          </Button>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal>
              <p className="font-display text-3xl italic leading-snug text-forest-700 sm:text-4xl">“{p.tagline}.”</p>
            </Reveal>
            {p.about.map((para, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p className="mt-6 text-lg leading-relaxed text-ink/70">{para}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <h2 className="mt-12 text-3xl font-medium text-forest-900">Highlights</h2>
            </Reveal>
            <Stagger className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <StaggerItem key={h}>
                  <div className="flex items-center gap-3 rounded-2xl border border-forest-900/10 bg-white p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-marigold-500/15 text-marigold-700">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-forest-900">{h}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal>
              <div className="mt-8 flex gap-4 rounded-[24px] bg-sand p-6">
                <Lightbulb className="h-6 w-6 shrink-0 text-marigold-600" />
                <p className="text-ink/75">
                  <span className="font-semibold text-forest-900">Local tip: </span>
                  {p.tip}
                </p>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="overflow-hidden rounded-[30px] bg-forest-900 text-cream">
                <div className="relative aspect-[4/3]">
                  <Photo src={p.image} alt={p.name} sizes="(min-width:1024px) 40vw, 100vw" />
                </div>
                <dl className="divide-y divide-white/10 px-7 py-3">
                  {facts.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4 py-4">
                      <Icon className="h-5 w-5 shrink-0 text-marigold-400" />
                      <dt className="w-28 shrink-0 text-sm text-cream/55">{label}</dt>
                      <dd className="font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-[30px] border border-forest-900/10 bg-white p-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-marigold-700">Included in the Classic Day</p>
                <ul className="mt-4 space-y-2 text-sm text-ink/70">
                  {["All 9 places in 4–5 hours", "Free pickup in Lonavala & Khandala", "Fuel, driver allowance & AC", `${business.driverLanguages.join(" & ")} speaking driver-guide`, "Fully customisable"].map((t) => (
                    <li key={t} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" /> {t}
                    </li>
                  ))}
                </ul>
                {business.startingPrice && (
                  <p className="mt-6 text-sm text-ink/60">
                    Starting from <span className="font-display text-3xl text-forest-900">₹{business.startingPrice}</span>
                  </p>
                )}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* prev / next */}
      <section className="pb-24">
        <div className="container-x grid gap-4 sm:grid-cols-2">
          {[
            { p: prev, label: "Previous stop", icon: ArrowLeft },
            { p: next, label: "Next stop", icon: ArrowRight },
          ].map(({ p: x, label, icon: Icon }) => (
            <TLink key={label} href={`/places/${x.slug}/`} className="group relative h-48 overflow-hidden rounded-[28px] bg-forest-900 sm:h-56">
              <Photo src={x.image} alt={x.name} sizes="50vw" className="absolute inset-0 opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-cream">
                <div>
                  <p className="text-xs uppercase tracking-wider text-marigold-300">{label}</p>
                  <p className="font-display text-3xl">{x.name}</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-forest-900 transition group-hover:bg-marigold-400">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </TLink>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  );
}
