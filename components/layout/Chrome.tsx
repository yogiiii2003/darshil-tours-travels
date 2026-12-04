"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { CalendarCheck, Phone } from "lucide-react";
import { TLink } from "@/components/ui/TLink";
import { WhatsAppIcon } from "@/components/ui/Bits";
import { LogoCard } from "@/components/ui/Logo";
import { business, links } from "@/config/business";

const waHello = () => links.whatsapp(`Hi! I'd like to plan a trip.`);

/** Thin progress bar at the very top */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-marigold-400 to-marigold-600" style={{ scaleX }} />;
}

/** Thumb-friendly bar on phones: Call · WhatsApp · Book */
export function MobileActionBar() {
  const pathname = usePathname();
  const onContact = pathname.startsWith("/contact");
  return (
    <motion.div
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
      initial={{ y: 120 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 140, damping: 18 }}
    >
      <div className="grid grid-cols-3 gap-1.5 rounded-[22px] bg-forest-950/90 p-1.5 shadow-2xl shadow-forest-950/40 backdrop-blur-xl">
        <a href={links.call} className="flex h-12 flex-col items-center justify-center rounded-2xl text-[0.7rem] font-semibold text-cream active:bg-white/10">
          <Phone className="mb-0.5 h-[18px] w-[18px]" /> Call
        </a>
        <a href={waHello()} target="_blank" rel="noopener noreferrer" className="flex h-12 flex-col items-center justify-center rounded-2xl text-[0.7rem] font-semibold text-cream active:bg-white/10">
          <WhatsAppIcon className="mb-0.5 h-[18px] w-[18px] text-[#25D366]" /> WhatsApp
        </a>
        <TLink
          href={onContact ? "#book" : "/contact/#book"}
          className="flex h-12 flex-col items-center justify-center rounded-2xl bg-marigold-500 text-[0.7rem] font-bold text-forest-950 active:bg-marigold-400"
        >
          <CalendarCheck className="mb-0.5 h-[18px] w-[18px]" /> Book
        </TLink>
      </div>
    </motion.div>
  );
}

/** Desktop floating WhatsApp bubble */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const [tip, setTip] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2200);
    const t2 = setTimeout(() => setTip(true), 5000);
    const t3 = setTimeout(() => setTip(false), 11000);
    return () => [t, t2, t3].forEach(clearTimeout);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-6 right-6 z-40 hidden items-center gap-3 md:flex"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          onHoverStart={() => setTip(true)}
          onHoverEnd={() => setTip(false)}
        >
          <AnimatePresence>
            {tip && (
              <motion.div
                initial={{ opacity: 0, x: 12, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.95 }}
                className="rounded-2xl bg-white px-4 py-3 text-sm shadow-xl shadow-forest-950/15"
              >
                <p className="font-semibold text-forest-900">Plan your trip on WhatsApp</p>
                <p className="text-ink/60">We reply fast — {business.hours.toLowerCase()}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <a
            href={waHello()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="relative grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-900/30 transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366] opacity-40" />
            <WhatsAppIcon className="relative h-8 w-8" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** First-visit intro: logo draws in, then the curtain lifts. Skipped on repeat visits (see layout script). */
export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (document.documentElement.classList.contains("seen")) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => {
      setDone(true);
      try {
        sessionStorage.setItem("dt-seen", "1");
      } catch {}
    }, 1250);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          id="preloader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest-900 text-cream"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div initial={{ scale: 0.85, opacity: 0, y: 14 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <LogoCard className="w-64 sm:w-72" priority />
          </motion.div>
          <motion.div className="mt-8 h-[2px] w-40 overflow-hidden rounded bg-white/10">
            <motion.div className="h-full bg-marigold-400" initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
