"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Phone } from "lucide-react";
import { faqs } from "@/data/faqs";
import { business, links } from "@/config/business";
import { SectionHeading, WhatsAppIcon } from "@/components/ui/Bits";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-24 sm:py-32" id="faq">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Good to know" title={"Questions,\n*answered.*"} intro="Everything travellers usually ask before booking. Still curious? We're one tap away." />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={links.call} className="inline-flex h-12 items-center gap-2 rounded-full bg-forest-900 px-5 text-sm font-semibold text-cream transition hover:bg-forest-700">
              <Phone className="h-4 w-4" /> {business.phoneDisplay}
            </a>
            <a
              href={links.whatsapp(`Hi! I have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-forest-900/15 px-5 text-sm font-semibold text-forest-900 transition hover:border-[#25D366] hover:bg-[#25D366]/10"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Ask on WhatsApp
            </a>
          </div>
        </div>

        <div className="divide-y divide-forest-900/10 border-y border-forest-900/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className={cn("font-display text-xl transition-colors sm:text-2xl", isOpen ? "text-forest-900" : "text-forest-900/80 group-hover:text-forest-900")}>{f.q}</span>
                  <span
                    className={cn(
                      "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500",
                      isOpen ? "rotate-45 border-marigold-500 bg-marigold-500 text-forest-950" : "border-forest-900/15 text-forest-900",
                    )}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-ink/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
