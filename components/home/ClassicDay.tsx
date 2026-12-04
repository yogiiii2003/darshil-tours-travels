"use client";

import { useRef, useState } from "react";
import { Check, Clock3, X, ArrowUpRight, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { places, mapStart } from "@/data/places";
import { business } from "@/config/business";
import { SectionHeading } from "@/components/ui/Bits";
import { Reveal } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";
import { TLink } from "@/components/ui/TLink";
import { bookingHref, cn } from "@/lib/utils";

const included = ["Fuel", "Driver allowance", "AC", "Free pickup in Lonavala & Khandala", "Driver as local guide"];
const excluded = ["Toll & parking (if any)", "Entry tickets & boating", "Food & snacks"];

/* Smooth curve between two points */
const curve = (a: { x: number; y: number }, b: { x: number; y: number }, bend = 0.22) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return `M${a.x} ${a.y} Q${mx - dy * bend} ${my + dx * bend} ${b.x} ${b.y}`;
};

const stops = [mapStart, ...places.map((p) => p.map)];
const segments = stops.slice(1).map((p, i) => curve(stops[i], p, i % 2 ? 0.25 : -0.22));

export function ClassicDay({ showHeading = true }: { showHeading?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const segs = gsap.utils.toArray<SVGPathElement>("[data-seg]");
      gsap.set(segs, { strokeDasharray: 1, strokeDashoffset: 1 });
      const tl = gsap.timeline({ paused: true });
      segs.forEach((s) => tl.to(s, { strokeDashoffset: 0, duration: 1, ease: "none" }));
      tl.eventCallback("onUpdate", () => {
        const idx = Math.floor(tl.progress() * segs.length + 0.02) - 1;
        setActive((prev) => (prev === idx ? prev : idx));
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(tl, {
          progress: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-stops]", start: "top 55%", end: "bottom 65%", scrub: 0.6 },
        });
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(tl, { progress: 1, duration: 4, ease: "power1.inOut", scrollTrigger: { trigger: "[data-map]", start: "top 70%", once: true } });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        tl.progress(1);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-sand py-24 sm:py-32" id="classic-day">
      <div className="container-x">
        {showHeading && (
          <SectionHeading
            eyebrow="Our signature plan"
            title={"The Classic Lonavala Day,\n*mapped* for you."}
            intro="A smart loop through all nine favourites, planned to dodge the crowds and end with the sunset. Your driver adjusts the order for traffic and weather."
          />
        )}

        {/* Plan card */}
        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-[32px] bg-forest-900 p-7 text-cream sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-marigold-500/25 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-marigold-500/15 px-3 py-1 text-xs font-semibold text-marigold-300">
                  <Sparkles className="h-3.5 w-3.5" /> Most booked
                </span>
                <h3 className="mt-4 text-3xl font-medium sm:text-4xl">Classic Lonavala Day</h3>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/75">
                  <span className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-marigold-400" /> 4–5 hours
                  </span>
                  <span>9 places</span>
                  <span>Fully customisable</span>
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cream/50">Included</p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {included.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cream/50">Paid separately</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-cream/70">
                    {excluded.map((t) => (
                      <li key={t} className="flex gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-cream/40" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-col gap-3 lg:items-end lg:text-right">
                {business.startingPrice && (
                  <p>
                    <span className="block text-xs uppercase tracking-wider text-cream/50">Starting from</span>
                    <span className="font-display text-5xl text-marigold-400">₹{business.startingPrice}</span>
                  </p>
                )}
                <p className="text-xs text-cream/50">Fare varies by vehicle, season & holidays</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button href={bookingHref({ trip: "sightseeing", plan: "classic" })}>Book this plan</Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Map + stops */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
            <div data-map className="relative h-full min-h-[420px] overflow-hidden rounded-[32px] bg-cream shadow-[0_30px_80px_-40px_rgba(16,57,42,0.45)]">
              <RouteMap active={active} />
            </div>
          </div>

          <ol data-stops className="relative space-y-4">
            <span className="absolute bottom-6 left-[27px] top-6 w-px bg-forest-900/10" aria-hidden />
            {places.map((p, i) => {
              const on = i <= active;
              return (
                <li key={p.slug}>
                  <TLink
                    href={`/places/${p.slug}/`}
                    className={cn(
                      "group relative flex gap-5 rounded-3xl p-4 pr-5 transition-all duration-500 sm:p-5",
                      i === active ? "bg-white shadow-[0_20px_50px_-30px_rgba(16,57,42,0.5)]" : "hover:bg-white/60",
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 font-display text-lg transition-all duration-500",
                        on ? "border-marigold-500 bg-marigold-500 text-forest-950" : "border-forest-900/15 bg-sand text-forest-900/50",
                      )}
                    >
                      {on ? <Check className="h-5 w-5" /> : p.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <h3 className="text-xl font-medium text-forest-900 sm:text-2xl">{p.name}</h3>
                        <span className="text-xs font-medium text-ink/45">{p.timeToSpend}</span>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-marigold-700">{p.kind}</p>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/60">{p.short}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-forest-900/30 transition group-hover:text-forest-900" />
                  </TLink>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Illustrated route map (not to scale)                               */
/* ------------------------------------------------------------------ */
function RouteMap({ active }: { active: number }) {
  return (
    <svg viewBox="0 0 640 720" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustrated route map of the Classic Lonavala Day">
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#174a37" opacity="0.12" />
        </pattern>
        <radialGradient id="hill" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#bcdccd" />
          <stop offset="1" stopColor="#bcdccd" stopOpacity="0" />
        </radialGradient>
        <filter id="pinShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#06190f" floodOpacity="0.25" />
        </filter>
      </defs>
      <rect width="640" height="720" fill="url(#dots)" />
      {/* hills */}
      <ellipse cx="120" cy="170" rx="160" ry="120" fill="url(#hill)" />
      <ellipse cx="520" cy="160" rx="170" ry="120" fill="url(#hill)" />
      <ellipse cx="300" cy="620" rx="220" ry="130" fill="url(#hill)" />
      {/* contour lines */}
      <g fill="none" stroke="#174a37" strokeOpacity="0.12" strokeWidth="1.2">
        <path d="M20 120 C 90 80, 170 140, 240 100" />
        <path d="M10 160 C 100 120, 180 190, 260 150" />
        <path d="M120 690 C 220 620, 360 680, 470 610" />
        <path d="M90 660 C 200 590, 350 650, 500 575" />
      </g>
      {/* lakes */}
      <path d="M150 232 C 175 215, 225 222, 228 245 C 230 268, 180 280, 158 266 C 140 256, 136 242, 150 232 Z" fill="#9ccfd8" opacity="0.6" />
      <path d="M285 405 C 310 388, 365 395, 368 420 C 371 446, 312 456, 290 440 C 272 428, 270 414, 285 405 Z" fill="#9ccfd8" opacity="0.6" />
      <path d="M370 492 C 385 480, 420 484, 424 500 C 428 518, 392 526, 377 516 C 365 508, 362 498, 370 492 Z" fill="#9ccfd8" opacity="0.6" />
      {/* highway */}
      <path d="M0 300 C 120 280, 220 330, 330 310 S 520 260, 640 240" fill="none" stroke="#e2d6bd" strokeWidth="10" strokeLinecap="round" />
      <path d="M0 300 C 120 280, 220 330, 330 310 S 520 260, 640 240" fill="none" stroke="#fbf7ef" strokeWidth="2" strokeDasharray="10 10" />
      <text x="628" y="226" fontSize="11" fill="#174a37" opacity="0.55" fontFamily="var(--font-jakarta)" textAnchor="end">
        Pune →
      </text>
      <text x="12" y="292" fontSize="11" fill="#174a37" opacity="0.55" fontFamily="var(--font-jakarta)">
        ← Mumbai
      </text>
      <text x="60" y="320" fontSize="13" fill="#174a37" opacity="0.5" fontStyle="italic" fontFamily="var(--font-fraunces)">
        Khandala
      </text>

      {/* route — faint full path + animated segments */}
      {segments.map((d, i) => (
        <path key={`b${i}`} d={d} fill="none" stroke="#174a37" strokeOpacity="0.15" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      ))}
      {segments.map((d, i) => (
        <path key={i} data-seg d={d} pathLength={1} fill="none" stroke="#f6a823" strokeWidth="4.5" strokeLinecap="round" />
      ))}

      {/* start */}
      <g transform={`translate(${mapStart.x} ${mapStart.y})`} filter="url(#pinShadow)">
        <circle r="16" fill="#10392a" />
        <circle r="6" fill="#ffc457" />
        <text y="36" textAnchor="middle" fontSize="14" fontWeight="700" fill="#10392a" fontFamily="var(--font-jakarta)">
          {mapStart.label}
        </text>
      </g>

      {/* stops */}
      {places.map((p, i) => {
        const on = i <= active;
        const current = i === active;
        const left = p.map.x > 470;
        return (
          <g key={p.slug} transform={`translate(${p.map.x} ${p.map.y})`} filter="url(#pinShadow)">
            {current && (
              <circle r="14" fill="#f6a823" opacity="0.35">
                <animate attributeName="r" values="14;30;14" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.45;0;0.45" dur="1.8s" repeatCount="indefinite" />
              </circle>
            )}
            <circle r={on ? 15 : 12} fill={on ? "#f6a823" : "#fbf7ef"} stroke={on ? "#df8d0a" : "#174a37"} strokeOpacity={on ? 1 : 0.35} strokeWidth="2" style={{ transition: "all .5s" }} />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={on ? "#06190f" : "#174a37"} fontFamily="var(--font-jakarta)">
              {p.order}
            </text>
            <g transform={`translate(${left ? -22 : 22} -6)`} style={{ opacity: on ? 1 : 0.55, transition: "opacity .5s" }}>
              <rect x={left ? -(p.name.length * 7.2 + 16) : 0} y="-12" rx="9" height="24" width={p.name.length * 7.2 + 16} fill={current ? "#10392a" : "#fbf7ef"} opacity={current ? 1 : 0.92} />
              <text x={left ? -8 : 8} y="5" textAnchor={left ? "end" : "start"} fontSize="12.5" fontWeight="600" fill={current ? "#fbf7ef" : "#10392a"} fontFamily="var(--font-jakarta)">
                {p.name}
              </text>
            </g>
          </g>
        );
      })}

      {/* compass + note */}
      <g transform="translate(590 670)" opacity="0.6">
        <circle r="20" fill="none" stroke="#174a37" strokeWidth="1.2" />
        <path d="M0 -15 L5 0 L0 15 L-5 0 Z" fill="#174a37" />
        <text y="-24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#174a37">
          N
        </text>
      </g>
      <text x="24" y="702" fontSize="11" fill="#174a37" opacity="0.5" fontFamily="var(--font-jakarta)">
        Illustrative map · not to scale
      </text>
    </svg>
  );
}
