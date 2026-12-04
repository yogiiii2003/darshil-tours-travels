"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Clock3, Info, MapPin } from "lucide-react";
import { packages, packageNotes, priceFor, vehicleTiers, allStops, type TourPackage, type VehicleTier, type Stop } from "@/data/packages";
import { SectionHeading } from "@/components/ui/Bits";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";
import { TLink } from "@/components/ui/TLink";
import { bookingHref, cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
/** Booking-form vehicle to pre-select for each price tier */
const tierVehicle: Record<VehicleTier, string> = { sedan: "sedan", suv: "suv", bus: "tempo" };
const PREVIEW = 6;

export function Packages({ showHeading = true }: { showHeading?: boolean }) {
  const [tier, setTier] = useState<VehicleTier>("sedan");

  return (
    <section className="relative overflow-hidden bg-sand py-24 sm:py-32" id="packages">
      <div className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-marigold-400/10 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {showHeading ? (
            <SectionHeading
              eyebrow="Sightseeing packages"
              title={"Pick a package,\n*see the price.*"}
              intro="Five ready-made Lonavala & Khandala tours. Prices are per vehicle, with toll & parking included."
            />
          ) : (
            <p className="max-w-xl text-lg text-ink/65">Prices are per vehicle, with toll & parking included. Switch the vehicle to compare.</p>
          )}

          {/* Vehicle switch */}
          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Vehicle" className="inline-flex w-full rounded-full border border-forest-900/10 bg-white p-1.5 shadow-[0_15px_40px_-25px_rgba(16,57,42,0.5)] sm:w-auto">
              {vehicleTiers.map((t) => {
                const on = tier === t.id;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={on}
                    type="button"
                    onClick={() => setTier(t.id)}
                    className="relative flex-1 rounded-full px-4 py-2.5 text-left transition sm:flex-none sm:px-5"
                  >
                    {on && <motion.span layoutId="pkg-tier" className="absolute inset-0 rounded-full bg-forest-900" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className={cn("relative block text-sm font-semibold", on ? "text-cream" : "text-forest-900")}>{t.label}</span>
                    <span className={cn("relative block text-[0.68rem] leading-tight", on ? "text-marigold-300" : "text-ink/45")}>{t.model}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-6" gap={0.08}>
          {packages.map((p, i) => (
            // xl: 3 cards on top, 2 wider cards below (6-column grid) so the last row has no gap
            <StaggerItem key={p.id} className={cn(i < 3 ? "xl:col-span-2" : "xl:col-span-3", i === packages.length - 1 && "md:col-span-2")}>
              <PackageCard pkg={p} index={i} tier={tier} />
            </StaggerItem>
          ))}
        </Stagger>

        {/* Good to know */}
        <Reveal className="mt-8">
          <div className="rounded-[28px] border border-forest-900/10 bg-cream/70 p-6 sm:p-7">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-700">
              <Info className="h-4 w-4" /> Good to know
            </p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm text-ink/70 sm:grid-cols-2 lg:grid-cols-4">
              {packageNotes.map((n) => (
                <li key={n} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {n}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink/45">Bus prices depend on the seater size (14, 17 or 20). Toll &amp; parking are included in packages only. Want different places? Build your own plan and we&apos;ll quote it.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PackageCard({ pkg, index, tier }: { pkg: TourPackage; index: number; tier: VehicleTier }) {
  const [open, setOpen] = useState(false);
  const stops = allStops(pkg);
  const twoDay = !!pkg.days;
  const featured = index === 0;
  const tierInfo = vehicleTiers.find((t) => t.id === tier)!;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[30px] p-6 transition duration-500 hover:-translate-y-1 sm:p-7",
        featured
          ? "bg-forest-900 text-cream shadow-[0_35px_70px_-35px_rgba(6,25,15,0.8)]"
          : "border border-forest-900/10 bg-white shadow-[0_25px_60px_-40px_rgba(16,57,42,0.45)] hover:shadow-[0_35px_70px_-35px_rgba(16,57,42,0.5)]",
      )}
    >
      {featured && <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-marigold-500/25 blur-3xl" aria-hidden />}

      <div className="relative flex items-center justify-between gap-3">
        <span className={cn("font-display text-sm", featured ? "text-marigold-300" : "text-marigold-700")}>{String(index + 1).padStart(2, "0")}</span>
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", featured ? "bg-white/10 text-cream" : "bg-forest-900/5 text-forest-800")}>
          <Clock3 className="h-3.5 w-3.5" /> {pkg.duration}
        </span>
      </div>

      <h3 className={cn("relative mt-4 font-display text-[1.7rem] leading-tight", featured ? "text-cream" : "text-forest-900")}>{pkg.name}</h3>
      <p className={cn("relative mt-1.5 text-sm", featured ? "text-cream/65" : "text-ink/55")}>{pkg.tagline}</p>

      {/* Price */}
      <div className="relative mt-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="relative h-12 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={tier}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className={cn("font-display text-[2.6rem] leading-[3rem]", featured ? "text-marigold-400" : "text-forest-900")}
              >
                {priceFor(pkg, tier)}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className={cn("text-xs", featured ? "text-cream/55" : "text-ink/45")}>
            {tierInfo.label} ({tierInfo.model}) · per vehicle
          </p>
        </div>
        <span className={cn("shrink-0 rounded-full px-3 py-1 text-xs font-semibold", featured ? "bg-marigold-500 text-forest-950" : "bg-marigold-500/15 text-marigold-700")}>
          {stops.length} places
        </span>
      </div>

      {/* Places */}
      <div className={cn("relative mt-6 border-t pt-5", featured ? "border-white/10" : "border-forest-900/10")}>
        {twoDay ? (
          <div className="space-y-4">
            {pkg.days!.map((d, di) => (
              <div key={d.label}>
                <p className={cn("text-xs font-semibold uppercase tracking-wider", featured ? "text-marigold-300" : "text-marigold-700")}>{d.label}</p>
                <StopList stops={di === 0 && !open ? d.stops.slice(0, 4) : d.stops} featured={featured} />
                {di === 0 && !open && <p className={cn("mt-1.5 text-xs", featured ? "text-cream/50" : "text-ink/45")}>+ {d.stops.length - 4} more</p>}
              </div>
            ))}
          </div>
        ) : (
          <>
            <StopList stops={open ? stops : stops.slice(0, PREVIEW)} featured={featured} />
          </>
        )}
        {(twoDay || stops.length > PREVIEW) && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className={cn("mt-3 inline-flex items-center gap-1 text-sm font-semibold", featured ? "text-marigold-300 hover:text-marigold-200" : "text-forest-700 hover:text-forest-900")}
          >
            {open ? "Show less" : `See all ${stops.length} places`}
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </button>
        )}
      </div>

      <div className="relative mt-auto pt-7">
        <Button
          href={bookingHref({ trip: "sightseeing", plan: pkg.id, vehicle: tierVehicle[tier] })}
          variant={featured ? "primary" : "dark"}
          className="w-full justify-center"
        >
          Book this package
        </Button>
      </div>
    </article>
  );
}

function StopList({ stops, featured }: { stops: Stop[]; featured: boolean }) {
  return (
    <motion.ul layout className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
      <AnimatePresence initial={false}>
        {stops.map((s) => (
          <motion.li
            key={s.name}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex min-w-0 gap-2"
          >
            <MapPin className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", featured ? "text-marigold-400" : "text-marigold-600")} />
            <span className={cn("min-w-0", featured ? "text-cream/85" : "text-ink/75")}>
              {s.slug ? (
                <TLink href={`/places/${s.slug}/`} className={cn("underline-offset-2 hover:underline", featured ? "hover:text-cream" : "hover:text-forest-900")}>
                  {s.name}
                </TLink>
              ) : (
                s.name
              )}
              {s.note && <span className={cn(featured ? "text-cream/50" : "text-ink/45")}> ({s.note})</span>}
            </span>
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
