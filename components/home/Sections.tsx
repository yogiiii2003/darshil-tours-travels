import { BusFront, MapPin, Route, ArrowUpRight, Plus } from "lucide-react";
import { extras } from "@/data/extras";
import { destinations, featuredJourney } from "@/data/journeys";
import { SectionHeading } from "@/components/ui/Bits";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { TLink } from "@/components/ui/TLink";
import { bookingHref, cn } from "@/lib/utils";
import { JourneyLine } from "@/components/home/JourneyLine";

/* ---------------- Nearby places (caves, forts, lakes) ---------------- */
export function Extras() {
  const withPhoto = extras.filter((e) => e.image);
  const noPhoto = extras.filter((e) => !e.image);
  // lg = 6 columns: first photo card is 2×2, every other card 2 wide. Widen the last card if a row would be left short.
  const lgCells = 4 + 2 * (withPhoto.length - 1) + 2 * noPhoto.length;
  const lgLast = lgCells % 6 === 4 ? "lg:col-span-4" : lgCells % 6 === 2 ? "lg:col-span-6" : "lg:col-span-2";
  // sm = 2 columns: first photo card full width, others 1 column each
  const smLast = (withPhoto.length - 1 + noPhoto.length) % 2 ? "sm:col-span-2" : "";
  return (
    <section className="relative py-24 sm:py-32" id="beyond">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Want more?"
            title={"Go further,\n*see more.*"}
            intro="Ancient caves, hill forts, lakeside sunsets and roaring waterfalls. Many are part of our bigger packages, or add any of them to your own plan at an extra charge based on distance."
          />
          <Button href={bookingHref({ trip: "custom" })} variant="outline">
            Add to my trip
          </Button>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6" gap={0.07}>
          {withPhoto.map((e, i) => (
            <StaggerItem key={e.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : "lg:col-span-2"}>
              <TLink
                href={bookingHref({ trip: "sightseeing", plan: "custom", extras: e.slug })}
                className="group relative block h-full min-h-[260px] overflow-hidden rounded-[28px] bg-forest-800"
              >
                <Photo src={e.image!} alt={e.name} sizes="(min-width:1024px) 40vw, 90vw" className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/10 to-transparent" />
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-forest-900 transition-all duration-500 group-hover:rotate-90 group-hover:bg-marigold-400">
                  <Plus className="h-5 w-5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <p className="text-xs font-semibold uppercase tracking-wider text-marigold-300">{e.kind}</p>
                  <h3 className={i === 0 ? "mt-1 text-4xl font-medium" : "mt-1 text-2xl font-medium"}>{e.name}</h3>
                  <p className="mt-2 text-sm text-cream/75">{e.line}</p>
                </div>
              </TLink>
            </StaggerItem>
          ))}
          {noPhoto.map((e, i) => (
            <StaggerItem key={e.slug} className={i === noPhoto.length - 1 ? cn(smLast, lgLast) : "lg:col-span-2"}>
              <TLink
                href={bookingHref({ trip: "sightseeing", plan: "custom", extras: e.slug })}
                className="group flex h-full min-h-[200px] flex-col justify-between rounded-[28px] border border-forest-900/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-30px_rgba(16,57,42,0.6)]"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-marigold-700">{e.kind}</p>
                <div>
                  <h3 className="text-2xl font-medium text-forest-900">{e.name}</h3>
                  <p className="mt-2 text-sm text-ink/60">{e.line}</p>
                </div>
              </TLink>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- Outstation ---------------- */
export function Journeys() {
  return (
    <section className="topo relative py-24 sm:py-32" id="outstation">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Outstation"
            title={"Lonavala to\n*anywhere* in India."}
            intro="Weekend getaways, temple trips and long road journeys — one way or round trip, in cars, tempo travellers or AC buses."
          />
          <Reveal delay={0.1}>
            <div className="relative mt-10 overflow-hidden rounded-[30px] bg-forest-900 p-7 text-cream sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-marigold-500/20 blur-2xl" />
              <p className="eyebrow text-marigold-300">
                <BusFront className="h-4 w-4" /> Recent journey
              </p>
              <h3 className="mt-3 text-2xl font-medium sm:text-3xl">{featuredJourney.title}</h3>
              <p className="mt-2 text-sm text-cream/70">{featuredJourney.line}</p>
              <JourneyLine stops={featuredJourney.stops} />
              <div className="mt-2 flex gap-6 text-sm">
                <span>
                  <span className="font-display text-3xl text-marigold-400">{featuredJourney.travellers}</span> travellers
                </span>
                <span className="self-end text-cream/60">{featuredJourney.vehicle}</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-2 gap-3 sm:gap-4" gap={0.05}>
          {destinations.map((d) => (
            <StaggerItem key={d.name}>
              <TLink
                href={bookingHref({ trip: "outstation", drop: d.name })}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-forest-900/10 bg-white/80 p-4 backdrop-blur transition hover:border-forest-800 hover:bg-forest-900 sm:p-5"
              >
                <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-100 text-forest-700 transition group-hover:bg-marigold-400 group-hover:text-forest-950 sm:grid">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg leading-tight text-forest-900 transition group-hover:text-cream sm:text-xl">{d.name}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-ink/50 transition group-hover:text-cream/60">{d.note}</span>
                </span>
                <ArrowUpRight className="ml-auto hidden h-4 w-4 shrink-0 text-forest-900/30 transition group-hover:text-marigold-400 sm:block" />
                {/* ticket notches */}
                <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-cream" />
                <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-cream" />
              </TLink>
            </StaggerItem>
          ))}
          <StaggerItem className="col-span-2">
            <TLink
              href={bookingHref({ trip: "outstation" })}
              className="flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-forest-900/20 p-5 font-semibold text-forest-800 transition hover:border-marigold-500 hover:bg-marigold-500/10"
            >
              <Route className="h-5 w-5" /> Somewhere else? Tell us — we go across India
            </TLink>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
