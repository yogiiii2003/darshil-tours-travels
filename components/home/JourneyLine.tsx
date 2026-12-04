"use client";

import { motion } from "motion/react";
import { BusFront } from "lucide-react";

/** Animated dotted route between stops, with a bus travelling along it */
export function JourneyLine({ stops }: { stops: string[] }) {
  return (
    <div className="relative my-8 h-16">
      <svg className="absolute inset-x-2 top-5 h-6 w-[calc(100%-1rem)]" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
        <path d="M2 12 C 60 -4, 100 28, 150 12 S 240 -4, 298 12" fill="none" stroke="rgba(251,247,239,0.18)" strokeWidth="2" strokeDasharray="4 6" />
        <motion.path
          d="M2 12 C 60 -4, 100 28, 150 12 S 240 -4, 298 12"
          fill="none"
          stroke="#f6a823"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
        />
      </svg>
      <motion.div
        className="absolute top-2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-marigold-400 text-forest-950 shadow-lg"
        initial={{ left: "2%" }}
        whileInView={{ left: "98%" }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
      >
        <BusFront className="h-4 w-4" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 flex justify-between text-xs font-semibold text-cream/80">
        {stops.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}
