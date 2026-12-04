"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { places } from "@/data/places";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/Bits";
import { TLink } from "@/components/ui/TLink";

/** Desktop: pinned horizontal journey through the sightseeing places. Mobile: swipeable cards. */
export function PlacesScroller() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.to(bar.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-card-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -9 },
            { xPercent: 9, ease: "none", scrollTrigger: { trigger: img.closest("[data-card]"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 3, y: 40 },
            { rotate: 0, y: 0, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "left 55%", scrub: true } },
          );
        });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-forest-900 text-cream" id="places">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="flex min-h-[100svh] flex-col justify-center py-24 lg:py-0">
        <div className="container-x lg:mt-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              dark
              eyebrow="Lonavala's favourite places"
              title={"The places\nyou'll *fall for.*"}
              intro="Lakes, waterfalls, cliff-top viewpoints, a marble temple and strawberry cream. Tap a place to see what makes it special."
            />
            <p className="hidden text-sm text-cream/50 lg:block">Keep scrolling →</p>
          </div>
        </div>

        <div className="no-scrollbar mt-12 overflow-x-auto lg:overflow-visible" data-lenis-prevent-touch>
          <div ref={track} className="flex w-max snap-x snap-mandatory gap-5 px-5 pb-4 md:px-8 lg:snap-none lg:gap-8 lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] lg:pr-20">
            {places.map((p) => (
              <TLink
                key={p.slug}
                href={`/places/${p.slug}/`}
                data-card
                className="group relative block h-[440px] w-[78vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-[30px] bg-forest-800 sm:h-[500px] lg:h-[56vh] lg:max-h-[560px] lg:w-[400px] lg:max-w-none"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <div data-card-img className="absolute -inset-x-[12%] inset-y-0">
                    <Photo src={p.image} alt={p.name} sizes="(min-width:1024px) 480px, 80vw" className="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-110" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/20 to-transparent" />
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="glass rounded-full px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-wider">{p.kind}</span>
                  <span className="font-display text-4xl italic text-cream/90">{String(p.order).padStart(2, "0")}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-sm text-marigold-300">{p.tagline}</p>
                  <h3 className="mt-1 text-3xl font-medium leading-tight">{p.name}</h3>
                  <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-cream/75 opacity-0 transition-all duration-700 ease-out-expo group-hover:max-h-32 group-hover:opacity-100 max-lg:max-h-32 max-lg:opacity-100">
                    {p.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                    Explore
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-cream text-forest-900 transition-all duration-500 group-hover:rotate-45 group-hover:bg-marigold-400">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </TLink>
            ))}
            {/* closing card */}
            <div data-card className="flex h-[440px] w-[78vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-[30px] border border-white/15 p-8 sm:h-[500px] lg:h-[56vh] lg:max-h-[560px] lg:w-[400px] lg:max-w-none">
              <p className="font-display text-4xl leading-tight">
                See them all, <span className="italic text-marigold-400">your way.</span>
              </p>
              <div>
                <p className="text-cream/70">Choose a ready-made package, or pick only the ones you love.</p>
                <TLink href="/sightseeing/#builder" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-marigold-500 px-6 font-semibold text-forest-950 transition hover:bg-marigold-400">
                  Build my day <ArrowUpRight className="h-4 w-4" />
                </TLink>
              </div>
            </div>
          </div>
        </div>

        <div className="container-x mt-10 hidden lg:block">
          <div className="h-[2px] w-full overflow-hidden rounded bg-white/10">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-marigold-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
