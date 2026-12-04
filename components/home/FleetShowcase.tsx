"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Snowflake, UsersRound, Sparkles } from "lucide-react";
import { fleet } from "@/data/fleet";
import { VehicleArt } from "@/components/home/VehicleArt";
import { SectionHeading } from "@/components/ui/Bits";
import { Button } from "@/components/ui/Button";
import { business } from "@/config/business";
import { bookingHref, cn } from "@/lib/utils";

export function FleetShowcase({ showHeading = true }: { showHeading?: boolean }) {
  const [index, setIndex] = useState(0);
  const [moving, setMoving] = useState(false);
  const v = fleet[index];

  return (
    <section className="relative overflow-hidden bg-forest-900 py-24 text-cream sm:py-32" id="fleet">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-forest-500/30 blur-3xl" />
      <div className="container-x relative">
        {showHeading && (
          <SectionHeading
            dark
            eyebrow="Our fleet"
            title={"From a sedan\nto an *AC bus.*"}
            intro="Two of you or a whole group — we send the right vehicle, clean and air-conditioned, with a driver who knows the road."
          />
        )}

        <div className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-2" role="tablist" data-lenis-prevent-touch>
          {fleet.map((f, i) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={i === index}
              onClick={() => i !== index && setIndex(i)}
              className={cn(
                "relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors",
                i === index ? "border-transparent text-forest-950" : "border-white/15 text-cream/70 hover:border-white/40 hover:text-cream",
              )}
            >
              {i === index && <motion.span layoutId="fleet-pill" className="absolute inset-0 rounded-full bg-marigold-400" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span className="relative">{f.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
          {/* Stage */}
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[32px] bg-gradient-to-b from-forest-800 to-forest-950">
              {/* sky elements */}
              <div className="absolute right-[12%] top-[14%] h-16 w-16 rounded-full bg-marigold-400/90 blur-[1px] sm:h-24 sm:w-24" />
              <svg className="absolute inset-x-0 bottom-[22%] h-1/3 w-full" viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden>
                <path d="M0 160 L90 100 L170 140 L280 50 L380 130 L470 80 L560 140 L680 60 L800 120 L800 200 L0 200 Z" fill="#174a37" />
                <path d="M0 180 L120 140 L220 170 L330 120 L450 170 L560 130 L680 175 L800 150 L800 200 L0 200 Z" fill="#10392a" />
              </svg>
              {/* road */}
              <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#1b2421]">
                <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden">
                  <motion.div
                    className="h-full w-[200%] bg-[repeating-linear-gradient(90deg,#f6a823_0_40px,transparent_40px_80px)]"
                    animate={{ x: moving ? ["0%", "-50%"] : "0%" }}
                    transition={{ repeat: moving ? Infinity : 0, duration: 0.6, ease: "linear" }}
                  />
                </div>
              </div>
              <AnimatePresence mode="wait" initial={false} onExitComplete={() => setMoving(true)}>
                <motion.div
                  key={v.id}
                  className="absolute inset-x-[6%] bottom-[11%]"
                  initial={{ x: "-120%" }}
                  animate={{ x: "0%" }}
                  exit={{ x: "130%" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationStart={() => setMoving(true)}
                  onAnimationComplete={() => setMoving(false)}
                >
                  <motion.div animate={moving ? { y: [0, -2, 0] } : { y: 0 }} transition={{ repeat: moving ? Infinity : 0, duration: 0.3 }}>
                    <VehicleArt kind={v.id} spinning={moving} className="w-full drop-shadow-2xl" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-sm text-marigold-300">{v.examples}</p>
              <h3 className="mt-2 text-5xl font-medium">{v.name}</h3>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <UsersRound className="h-5 w-5 text-marigold-400" />
                  <p className="mt-3 text-xs uppercase tracking-wider text-cream/50">Seats</p>
                  <p className="font-semibold">{v.seats}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Sparkles className="h-5 w-5 text-marigold-400" />
                  <p className="mt-3 text-xs uppercase tracking-wider text-cream/50">Best for</p>
                  <p className="font-semibold">{v.bestFor}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {v.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-cream/80">
                    {f === "AC" ? <Snowflake className="h-4 w-4 text-sky-300" /> : <Check className="h-4 w-4 text-emerald-400" />}
                    {f === "AC" ? "Fully air-conditioned" : f}
                  </li>
                ))}
                <li className="flex items-center gap-3 text-cream/80">
                  <Check className="h-4 w-4 text-emerald-400" /> {business.driverLanguages.join(" & ")} speaking driver
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={bookingHref({ vehicle: v.name })}>Request a {v.name}</Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-10 text-sm text-cream/50">Vehicle models are indicative — the exact vehicle is confirmed when you book. Group of any size? We&apos;ll arrange it.</p>
      </div>
    </section>
  );
}
