"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Photo } from "@/components/ui/Photo";
import { SplitText } from "@/components/ui/Motion";
import { TLink } from "@/components/ui/TLink";
import { useIntroDelay } from "@/lib/hooks";

/** Dark banner at the top of inner pages: photo + breadcrumb + animated title */
export function PageHero({
  eyebrow,
  title,
  intro,
  image = "hero/hero",
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const delay = useIntroDelay();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-ph-img]", { scale: 1.18 }, { scale: 1.05, duration: 2.2, ease: "power3.out" });
        gsap.to("[data-ph-img]", { yPercent: 16, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  const d = delay ?? 0;
  return (
    <section ref={root} className="relative isolate overflow-hidden bg-forest-950 pb-36 pt-36 text-cream sm:pb-44 sm:pt-44">
      <div className="absolute inset-0 -z-10">
        <div data-ph-img className="absolute inset-0">
          <Photo src={image} alt="" priority sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/50 to-forest-950/85" />
      </div>
      <div className="container-x">
        {crumbs.length > 0 && (
          <motion.nav initial={{ opacity: 0 }} animate={delay !== null ? { opacity: 1 } : undefined} transition={{ delay: d }} aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-cream/60">
            <TLink href="/" className="hover:text-cream">
              Home
            </TLink>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3" />
                <TLink href={c.href} className="hover:text-cream">
                  {c.label}
                </TLink>
              </span>
            ))}
          </motion.nav>
        )}
        <motion.p initial={{ opacity: 0, y: 12 }} animate={delay !== null ? { opacity: 1, y: 0 } : undefined} transition={{ delay: d, duration: 0.7 }} className="eyebrow text-marigold-300">
          <span className="h-px w-8 bg-marigold-300/60" />
          {eyebrow}
        </motion.p>
        {delay !== null ? (
          <SplitText
            as="h1"
            onMount
            delay={d + 0.1}
            text={title}
            className="mt-5 max-w-4xl text-5xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.6rem]"
            accentClass="italic text-marigold-400"
          />
        ) : (
          <h1 className="mt-5 max-w-4xl text-5xl opacity-0 sm:text-7xl">{title.replace(/\*/g, "")}</h1>
        )}
        {intro && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={delay !== null ? { opacity: 1, y: 0 } : undefined} transition={{ delay: d + 0.5, duration: 0.8 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={delay !== null ? { opacity: 1, y: 0 } : undefined} transition={{ delay: d + 0.65, duration: 0.8 }} className="mt-9">
            {children}
          </motion.div>
        )}
      </div>
      <svg className="absolute inset-x-0 bottom-0 block h-20 w-full sm:h-28" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path fill="#174a37" opacity="0.6" d="M0 70 L120 40 L240 75 L380 20 L520 70 L660 35 L800 80 L950 25 L1100 75 L1240 40 L1440 70 L1440 120 L0 120 Z" />
        <path fill="#fbf7ef" d="M0 100 C 200 70, 380 110, 600 85 S 1000 60, 1200 90 S 1380 100, 1440 80 L1440 120 L0 120 Z" />
      </svg>
    </section>
  );
}
