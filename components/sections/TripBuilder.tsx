"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock3, Plus, RotateCcw, Wand2 } from "lucide-react";
import { places } from "@/data/places";
import { extras } from "@/data/extras";
import { Photo } from "@/components/ui/Photo";
import { usePageTransition } from "@/components/layout/Providers";
import { bookingHref, cn } from "@/lib/utils";

/** "20–30 min" → 25 */
const minutes = (s: string) => {
  const n = s.match(/\d+/g)?.map(Number) ?? [20];
  return n.length > 1 ? (n[0] + n[1]) / 2 : n[0];
};

export function TripBuilder() {
  const { navigate } = usePageTransition();
  const [picked, setPicked] = useState<string[]>([]);
  const [extra, setExtra] = useState<string[]>([]);

  const estimate = useMemo(() => {
    if (!picked.length) return null;
    const total = picked.reduce((sum, s) => sum + minutes(places.find((p) => p.slug === s)!.timeToSpend) + 12, 15);
    const lo = Math.max(1, Math.floor(total / 60));
    const hi = Math.ceil((total + 30) / 60);
    return lo === hi ? `≈ ${lo} hr` : `≈ ${lo}–${hi} hrs`;
  }, [picked]);

  const toggle = (list: string[], set: (v: string[]) => void, slug: string) => set(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);

  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {places.map((p) => {
          const on = picked.includes(p.slug);
          return (
            <motion.button
              key={p.slug}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => toggle(picked, setPicked, p.slug)}
              aria-pressed={on}
              className={cn("group relative aspect-[3/4] overflow-hidden rounded-[24px] text-left transition-shadow", on && "ring-4 ring-marigold-500 ring-offset-4 ring-offset-cream")}
            >
              <Photo src={p.image} alt={p.name} sizes="(min-width:1024px) 20vw, 45vw" className="absolute inset-0 transition duration-700 group-hover:scale-110" />
              <span className={cn("absolute inset-0 transition duration-500", on ? "bg-forest-950/45" : "bg-gradient-to-t from-forest-950/90 via-forest-950/10 to-transparent")} />
              <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[0.65rem] font-bold text-forest-900">{p.timeToSpend}</span>
              <span className={cn("absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full transition-all duration-300", on ? "bg-marigold-500 text-forest-950" : "bg-white/20 text-cream backdrop-blur")}>
                {on ? <Check className="h-4 w-4" strokeWidth={3} /> : <Plus className="h-4 w-4" />}
              </span>
              <span className="absolute inset-x-4 bottom-4 text-cream">
                <span className="block text-xs text-marigold-300">{p.kind}</span>
                <span className="block font-display text-xl leading-tight">{p.name}</span>
              </span>
            </motion.button>
          );
        })}
        <button
          type="button"
          onClick={() => setPicked(picked.length === places.length ? [] : places.map((p) => p.slug))}
          className="flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed border-forest-900/20 p-4 text-center font-semibold text-forest-800 transition hover:border-marigold-500 hover:bg-marigold-500/10"
        >
          <Wand2 className="h-7 w-7" />
          {picked.length === places.length ? "Clear all" : `Select all ${places.length}`}
        </button>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-forest-900">
          Add nearby places <span className="font-normal text-ink/45">— extra charge depending on distance</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {extras.map((e) => {
            const on = extra.includes(e.slug);
            return (
              <motion.button
                key={e.slug}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => toggle(extra, setExtra, e.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition",
                  on ? "border-forest-800 bg-forest-900 text-cream" : "border-forest-900/15 bg-white text-forest-900 hover:border-forest-900/40",
                )}
              >
                {on ? <Check className="h-3.5 w-3.5 text-marigold-400" /> : <Plus className="h-3.5 w-3.5" />} {e.name}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Floating summary */}
      <AnimatePresence>
        {(picked.length > 0 || extra.length > 0) && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="sticky bottom-24 z-20 mt-10 md:bottom-6"
          >
            <div className="flex flex-col items-start gap-4 rounded-[26px] bg-forest-900 p-5 text-cream shadow-2xl shadow-forest-950/30 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="font-display text-2xl">
                  <motion.span key={picked.length + extra.length} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block text-marigold-400">
                    {picked.length + extra.length}
                  </motion.span>{" "}
                  place{picked.length + extra.length === 1 ? "" : "s"} in your day
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-cream/60">
                  <Clock3 className="h-4 w-4" /> {estimate ?? "Nearby places only"} {extra.length > 0 && "· + extra places"}
                </p>
              </div>
              <div className="flex w-full gap-2 sm:w-auto">
                <button type="button" onClick={() => (setPicked([]), setExtra([]))} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/20 transition hover:bg-white/10" aria-label="Reset">
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(bookingHref({ trip: "sightseeing", plan: "custom", places: picked.join(","), extras: extra.join(",") }))}
                  className="h-12 flex-1 rounded-full bg-marigold-500 px-6 font-semibold text-forest-950 transition hover:bg-marigold-400 sm:flex-none"
                >
                  Book this plan →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
