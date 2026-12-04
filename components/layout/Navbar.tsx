"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Phone } from "lucide-react";
import { TLink } from "@/components/ui/TLink";
import { Logo } from "@/components/ui/Logo";
import { business, links } from "@/config/business";
import { cn } from "@/lib/utils";
import { getLenis } from "@/lib/lenis";
import { WhatsAppIcon } from "@/components/ui/Bits";
import { navItems } from "@/data/nav";


const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")) || (href === "/sightseeing/" && pathname.startsWith("/places"));

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 420 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={cn("transition-all duration-500", solid && !open ? "py-2" : "py-4")}>
          <nav
            className={cn(
              "container-x flex items-center justify-between rounded-full transition-all duration-500",
              solid && !open ? "glass-light mx-3 max-w-[1240px] shadow-[0_8px_40px_-12px_rgba(6,25,15,0.25)] md:mx-auto" : "",
            )}
            aria-label="Main"
          >
            <TLink href="/" className="group relative z-10 flex items-center py-2" aria-label={`${business.name} — home`}>
              <Logo light={!solid || open} />
            </TLink>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="relative">
                    <TLink
                      href={item.href}
                      className={cn(
                        "relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        solid ? (active ? "text-cream" : "text-forest-900 hover:text-forest-600") : active ? "text-forest-950" : "text-cream/85 hover:text-cream",
                      )}
                    >
                      {item.label}
                    </TLink>
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className={cn("absolute inset-0 rounded-full", solid ? "bg-forest-800" : "bg-cream")}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="relative z-10 flex items-center gap-2">
              <a
                href={links.call}
                className={cn(
                  "hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors md:flex",
                  solid && !open ? "text-forest-900 hover:bg-forest-900/5" : "text-cream hover:bg-white/10",
                )}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <Phone className="h-4 w-4" />
                {business.phoneDisplay}
              </a>
              <TLink
                href="/contact/#book"
                className="hidden h-11 items-center rounded-full bg-marigold-500 px-5 text-sm font-semibold text-forest-950 transition hover:bg-marigold-400 sm:flex"
              >
                Book a ride
              </TLink>
              <button
                onClick={() => setOpen((o) => !o)}
                className={cn(
                  "relative grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden",
                  solid && !open ? "bg-forest-900 text-cream" : "bg-white/15 text-cream backdrop-blur",
                )}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                <span className="relative block h-3.5 w-5">
                  <motion.span className="absolute left-0 top-0 h-[2px] w-5 rounded bg-current" animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} />
                  <motion.span className="absolute left-0 top-[6px] h-[2px] w-5 rounded bg-current" animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }} />
                  <motion.span className="absolute left-0 top-[12px] h-[2px] w-5 rounded bg-current" animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-forest-900 text-cream lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="topo pointer-events-none absolute inset-0 opacity-40 invert" />
            <ul className="container-x relative mt-28 flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TLink
                    href={item.href}
                    className={cn(
                      "flex items-baseline gap-4 border-b border-white/10 py-3 font-display text-[2.4rem] leading-tight",
                      isActive(pathname, item.href) ? "text-marigold-400 italic" : "text-cream",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-sans text-xs text-cream/40">0{i + 1}</span>
                    {item.label}
                  </TLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="container-x relative mt-auto grid grid-cols-2 gap-3 pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              <a href={links.call} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-cream font-semibold text-forest-900">
                <Phone className="h-5 w-5" /> Call now
              </a>
              <a
                href={links.whatsapp(`Hi! I'd like to plan a trip.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#25D366] font-semibold text-white"
              >
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
              <p className="col-span-2 mt-2 text-center text-sm text-cream/50">{business.hours} · {business.tagline}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
