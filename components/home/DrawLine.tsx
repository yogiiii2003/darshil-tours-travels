"use client";

import { motion } from "motion/react";

/** Road that draws itself between the 3 steps (desktop) */
export function DrawLine() {
  const d = "M0 20 C 100 -6, 200 46, 300 20 S 500 -6, 600 20";
  return (
    <svg className="pointer-events-none absolute left-[17%] top-7 hidden h-10 w-[66%] md:block" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden>
      <path d={d} fill="none" stroke="#174a37" strokeOpacity="0.15" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" />
      <motion.path
        d={d}
        fill="none"
        stroke="#f6a823"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      />
    </svg>
  );
}
