import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, SplitText } from "@/components/ui/Motion";

/** Eyebrow + animated title + intro text */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <span className={cn("eyebrow", dark ? "text-marigold-300" : "text-forest-600", align === "center" && "justify-center")}>
          <span className={cn("h-px w-8", dark ? "bg-marigold-300/60" : "bg-forest-600/50")} />
          {eyebrow}
        </span>
      </Reveal>
      <SplitText
        text={title}
        className={cn(
          "mt-4 text-[2.35rem] font-medium leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.6rem]",
          dark ? "text-cream" : "text-forest-900",
        )}
        accentClass={dark ? "italic text-marigold-400" : "italic text-marigold-600"}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-cream/70" : "text-ink/65", align === "center" && "mx-auto")}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Layered Sahyadri ridges — used as soft section edges */
export function Ridges({ className, colors = ["#174a37", "#10392a", "#fbf7ef"] }: { className?: string; colors?: [string, string, string] | string[] }) {
  return (
    <svg className={cn("pointer-events-none block w-full", className)} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden>
      <path fill={colors[0]} opacity="0.55" d="M0 120 L90 80 L180 110 L300 40 L420 100 L540 60 L640 110 L760 30 L900 105 L1020 55 L1140 100 L1260 45 L1360 90 L1440 70 L1440 220 L0 220 Z" />
      <path fill={colors[1]} opacity="0.8" d="M0 160 L120 120 L230 150 L360 95 L480 145 L610 110 L720 150 L850 90 L980 150 L1100 115 L1230 155 L1340 120 L1440 140 L1440 220 L0 220 Z" />
      <path fill={colors[2]} d="M0 200 C 160 175, 300 205, 460 185 S 760 170, 920 190 S 1240 175, 1440 192 L1440 220 L0 220 Z" />
    </svg>
  );
}

/** Official-style WhatsApp glyph */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.8.7.71 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.03-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

/** Infinite scrolling text strip */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-10 whitespace-nowrap">
          <span>{t}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5 opacity-70" aria-hidden>
            <path fill="currentColor" d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("flex overflow-hidden", className)} aria-hidden>
      <div className="flex animate-marquee hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}
