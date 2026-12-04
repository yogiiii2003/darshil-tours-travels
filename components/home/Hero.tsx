"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { CalendarDays, CalendarCheck, MapPin, Minus, Plus, Search, Clock3, Languages, Fuel } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Photo } from "@/components/ui/Photo";
import { SplitText, Magnetic } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Bits";
import { usePageTransition } from "@/components/layout/Providers";
import { business, links } from "@/config/business";
import { bookingHref, cn, taglineForSplit } from "@/lib/utils";
import { packagesFrom } from "@/data/packages";
import { useIntroDelay } from "@/lib/hooks";

const EASE = [0.16, 1, 0.3, 1] as const;

const chips = [
  { icon: Fuel, label: "Fuel, driver & AC included" },
  { icon: Clock3, label: business.hours },
  { icon: Languages, label: `${business.driverLanguages.join(" & ")} speaking drivers` },
  { icon: CalendarCheck, label: "Advance booking available" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const delay = useIntroDelay();
  const ready = delay !== null;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-hero-img]", { scale: 1.22 }, { scale: 1.08, duration: 2.6, ease: "power3.out" });
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-img]", { yPercent: 18, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-content]", { yPercent: -22, opacity: 0.1, ease: "none", scrollTrigger: { ...st, end: "80% top" } });
        gsap.to("[data-ridge='back']", { yPercent: -10, ease: "none", scrollTrigger: st });
        gsap.to("[data-ridge='mid']", { yPercent: -22, ease: "none", scrollTrigger: st });
        gsap.to("[data-mist]", { xPercent: 12, ease: "none", scrollTrigger: st });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-950 text-cream">
      {/* Photo */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-img className="absolute inset-0 origin-center will-change-transform">
          <Photo src="hero/hero" alt="Monsoon clouds over the Khandala ghats" priority sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/75 via-forest-950/25 to-forest-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/70 via-forest-950/10 to-transparent" />
        {/* drifting mist */}
        <div data-mist className="pointer-events-none absolute inset-0">
          <div className="absolute -left-1/4 top-[18%] h-[45%] w-[90%] animate-mist rounded-full bg-white/25 blur-3xl" />
          <div className="absolute -right-1/4 top-[45%] h-[35%] w-[80%] animate-mist-slow rounded-full bg-white/20 blur-3xl" />
        </div>
      </div>

      {/* Content */}
      <div data-hero-content className="container-x relative flex flex-1 flex-col justify-center pb-44 pt-32 sm:pb-52 lg:pb-56">
        <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, ease: EASE, delay: delay ?? 0 }}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-cream/90"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-marigold-400" />
              </span>
              Lonavala · Khandala · Anywhere in India
            </motion.div>

            {ready && (
              <SplitText
                as="h1"
                onMount
                delay={(delay ?? 0) + 0.1}
                stagger={0.09}
                text={taglineForSplit(business.tagline)}
                className="mt-6 text-[3.6rem] font-medium leading-[0.92] tracking-[-0.03em] sm:text-[5.5rem] lg:text-[7.4rem]"
                accentClass="italic font-normal text-marigold-400"
              />
            )}
            {!ready && <h1 className="mt-6 text-[3.6rem] leading-[0.92] opacity-0 sm:text-[5.5rem] lg:text-[7.4rem]">{business.tagline}</h1>}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: (delay ?? 0) + 0.55 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
            >
              Lonavala & Khandala sightseeing, airport transfers and road trips across India — in clean AC cars with local drivers who know
              every bend. <span className="font-semibold text-cream">Advance booking available. Open 24×7.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: (delay ?? 0) + 0.7 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Magnetic>
                <Button href="/contact/#book" size="lg">
                  Plan my trip
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  href={links.whatsapp(`Hi! I'd like to plan a trip.`)}
                  variant="glass"
                  size="lg"
                  arrow={false}
                  icon={<WhatsAppIcon className="h-5 w-5 text-[#25D366]" />}
                >
                  WhatsApp us
                </Button>
              </Magnetic>
            </motion.div>
          </div>

          <QuickBook delay={(delay ?? 0) + 0.85} ready={ready} />
        </div>

        <motion.ul
          initial="hidden"
          animate={ready ? "show" : undefined}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: (delay ?? 0) + 1 } } }}
          className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-cream/80"
        >
          {chips.map(({ icon: Icon, label }) => (
            <motion.li key={label} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-marigold-400" /> {label}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* Layered ridges melt into the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <svg data-ridge="back" className="absolute bottom-6 block h-40 w-full sm:h-56" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden>
          <path fill="#174a37" opacity="0.55" d="M0 170 L110 120 L220 150 L340 70 L460 140 L580 95 L700 150 L830 60 L960 140 L1080 90 L1200 150 L1320 80 L1440 120 L1440 240 L0 240 Z" />
        </svg>
        <svg data-ridge="mid" className="absolute bottom-0 block h-32 w-full sm:h-44" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden>
          <path fill="#0b2a1e" opacity="0.9" d="M0 150 L140 110 L260 140 L400 80 L520 135 L660 100 L780 145 L920 85 L1050 140 L1180 105 L1310 145 L1440 115 L1440 200 L0 200 Z" />
        </svg>
        <svg className="relative block h-16 w-full sm:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path fill="#fbf7ef" d="M0 60 C 200 30, 380 70, 600 45 S 1000 20, 1200 50 S 1380 60, 1440 40 L1440 80 L0 80 Z" />
        </svg>
      </div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-cream/60 lg:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: (delay ?? 0) + 1.4 }}
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-cream/20">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-marigold-400" animate={{ y: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} />
        </span>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
const tabs = [
  { id: "sightseeing", label: "Sightseeing" },
  { id: "one-way", label: "One way" },
  { id: "round-trip", label: "Round trip" },
  { id: "airport", label: "Airport" },
];

function QuickBook({ delay, ready }: { delay: number; ready: boolean }) {
  const { navigate } = usePageTransition();
  const [tab, setTab] = useState("sightseeing");
  const [pickup, setPickup] = useState("");
  const [date, setDate] = useState("");
  const [pax, setPax] = useState(2);
  const today = new Date().toISOString().split("T")[0];

  return (
    <motion.form
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 1, ease: EASE, delay }}
      onSubmit={(e) => {
        e.preventDefault();
        navigate(bookingHref({ trip: tab, pickup, date, pax }));
      }}
      className="glass-card relative w-full max-w-md overflow-hidden rounded-[28px] p-5 sm:p-6 lg:justify-self-end"
    >
      {/* soft light sweep across the glass */}
      <span className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-marigold-400/20 blur-3xl" aria-hidden />
      <p className="relative font-display text-xl">Where to next?</p>
      <p className="relative mt-1 text-sm text-cream/70">Get a quick quote on call or WhatsApp.</p>

      <div className="relative mt-5 grid grid-cols-4 gap-1 rounded-2xl border border-white/10 bg-forest-950/45 p-1" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn("relative rounded-xl px-1 py-2 text-[0.72rem] font-semibold transition-colors sm:text-xs", tab === t.id ? "text-forest-950" : "text-cream/70 hover:text-cream")}
          >
            {tab === t.id && <motion.span layoutId="qb-tab" className="absolute inset-0 rounded-xl bg-marigold-400" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-4 space-y-3">
        <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 transition focus-within:bg-white/15 focus-within:ring-2 focus-within:ring-marigold-400/60">
          <MapPin className="h-5 w-5 shrink-0 text-marigold-400" />
          <span className="flex-1">
            <span className="block text-[0.65rem] font-semibold uppercase tracking-wider text-cream/50">{tab === "airport" ? "Airport or address" : "Pickup location"}</span>
            <input
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder={tab === "airport" ? "e.g. Pune Airport" : "Hotel, villa or station"}
              className="w-full bg-transparent text-[0.95rem] text-cream placeholder:text-cream/40 focus:outline-none"
            />
          </span>
        </label>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 transition focus-within:bg-white/15 focus-within:ring-2 focus-within:ring-marigold-400/60">
            <CalendarDays className="h-5 w-5 shrink-0 text-marigold-400" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.65rem] font-semibold uppercase tracking-wider text-cream/50">Date</span>
              <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-transparent text-[0.95rem] text-cream [color-scheme:dark] focus:outline-none" />
            </span>
          </label>
          <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-2">
            <span className="text-center text-[0.65rem] font-semibold uppercase tracking-wider text-cream/50">Guests</span>
            <div className="mt-1 flex items-center gap-2">
              <button type="button" aria-label="Fewer guests" onClick={() => setPax((p) => Math.max(1, p - 1))} className="grid h-7 w-7 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <Minus className="h-3.5 w-3.5" />
              </button>
              <motion.span key={pax} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-6 text-center font-semibold tabular-nums">
                {pax}
              </motion.span>
              <button type="button" aria-label="More guests" onClick={() => setPax((p) => Math.min(99, p + 1))} className="grid h-7 w-7 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button type="submit" className="group relative mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-500 font-semibold text-forest-950 shadow-[0_12px_30px_-12px_rgba(246,168,35,0.8)] transition hover:bg-marigold-400 active:scale-[0.98]">
        <Search className="h-5 w-5 transition-transform group-hover:rotate-12" /> Continue booking
      </button>
      <p className="relative mt-3 text-center text-xs text-cream/70">
        Sightseeing packages from <span className="font-semibold text-marigold-300">{packagesFrom}</span> · Toll &amp; parking included
      </p>
    </motion.form>
  );
}
