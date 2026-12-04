"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis, getLenis, scrollToTarget } from "@/lib/lenis";
import { business } from "@/config/business";
import { LogoCard } from "@/components/ui/Logo";

/* ------------------------------------------------------------------ */
/*  Page transitions: a mountain "curtain" sweeps up between pages     */
/* ------------------------------------------------------------------ */
const TransitionCtx = createContext<{ navigate: (href: string) => void }>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionCtx);

const normalise = (p: string) => p.replace(/\/+$/, "") || "/";

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const busy = useRef(false);

  /* Smooth scrolling (desktop wheel/trackpad; touch stays native) */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (busy.current) return;
      const url = new URL(href, window.location.href);
      const samePage = normalise(url.pathname) === normalise(window.location.pathname);
      if (samePage) {
        if (url.search !== window.location.search) router.replace(url.pathname + url.search + url.hash, { scroll: false });
        if (url.hash) scrollToTarget(url.hash);
        else scrollToTarget(0);
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !curtain.current) {
        router.push(href);
        return;
      }
      busy.current = true;
      pending.current = href;
      getLenis()?.stop();
      const layers = curtain.current.querySelectorAll("[data-layer]");
      gsap
        .timeline()
        .set(curtain.current, { display: "block" })
        .fromTo(layers, { yPercent: 105 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", stagger: 0.08 })
        .fromTo("[data-curtain-logo]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, "-=0.25")
        .add(() => router.push(href));
    },
    [router],
  );

  /* When the new page arrives, lift the curtain */
  useEffect(() => {
    if (!pending.current || !curtain.current) return;
    const href = pending.current;
    pending.current = null;
    const hash = new URL(href, window.location.href).hash;
    window.scrollTo(0, 0);
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    getLenis()?.start();
    const layers = Array.from(curtain.current.querySelectorAll("[data-layer]")).reverse();
    gsap
      .timeline({
        delay: 0.15,
        onComplete: () => {
          gsap.set(curtain.current, { display: "none" });
          busy.current = false;
          ScrollTrigger.refresh();
          if (hash) setTimeout(() => scrollToTarget(hash), 60);
        },
      })
      .to("[data-curtain-logo]", { opacity: 0, y: -16, duration: 0.25 })
      .to(layers, { yPercent: -105, duration: 0.8, ease: "expo.inOut", stagger: 0.07 }, "-=0.1");
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <TransitionCtx.Provider value={{ navigate }}>
        {children}
        <div ref={curtain} className="pointer-events-auto fixed inset-0 z-[90] hidden" aria-hidden>
          <div data-layer className="absolute inset-0 bg-marigold-500" />
          <div data-layer className="absolute inset-0 overflow-hidden bg-forest-900">
            <svg className="absolute -top-[2px] left-0 h-24 w-full -translate-y-full text-forest-900" viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path fill="currentColor" d="M0 120 L0 70 L140 30 L260 80 L420 10 L560 70 L700 40 L860 90 L1010 20 L1160 75 L1300 35 L1440 80 L1440 120 Z" />
            </svg>
            <div data-curtain-logo className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-cream opacity-0">
              <LogoCard className="w-56" priority />
              <p className="font-display text-2xl italic text-cream/80">{business.tagline}</p>
            </div>
          </div>
        </div>
      </TransitionCtx.Provider>
    </MotionConfig>
  );
}
