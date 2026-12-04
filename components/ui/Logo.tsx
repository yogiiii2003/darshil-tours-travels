/* eslint-disable @next/next/no-img-element -- static export, files are pre-sized by `npm run brand` */
import { business } from "@/config/business";
import { cn } from "@/lib/utils";

/**
 * Logo files come from ONE source: assets/brand/logo.png → `npm run brand` (scripts/make-brand.mjs).
 * - Logo:     compact crop (scene + "Darshil" + "TOURS TRAVELS") for the menu bar
 * - LogoCard: the whole logo on a white card, for dark backgrounds
 * - LogoIcon: the "D" + sun icon (same art as the favicon)
 */
const NAV_W = 320, NAV_H = 139; // logo-nav ratio 1576×684
const FULL_W = 480, FULL_H = 257; // logo-full ratio 1560×836

/** Menu-bar logo. `light` = it sits on a dark/photo background, so it gets a white card behind it. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-2xl px-2.5 py-1 transition-[background-color,box-shadow] duration-500",
        light ? "bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]" : "bg-transparent shadow-none",
        className,
      )}
    >
      <img
        src="/brand/logo-nav-320.webp"
        srcSet="/brand/logo-nav-320.webp 320w, /brand/logo-nav-640.webp 640w"
        sizes="120px"
        width={NAV_W}
        height={NAV_H}
        alt={business.name}
        draggable={false}
        className="h-10 w-auto transition-transform duration-500 group-hover:scale-[1.04] sm:h-11 lg:h-[52px]"
      />
    </span>
  );
}

/** Whole logo (with "Explore • Travel • Discover" and "LONAVALA") on a white card. Width comes from className. */
export function LogoCard({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn("block rounded-[24px] bg-white px-4 py-3 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)]", className)}>
      <img
        src="/brand/logo-full-480.webp"
        srcSet="/brand/logo-full-480.webp 480w, /brand/logo-full-960.webp 960w"
        sizes="300px"
        width={FULL_W}
        height={FULL_H}
        alt={business.name}
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        className="h-auto w-full"
      />
    </span>
  );
}

/** Square "D" icon (same artwork as the favicon). */
export function LogoIcon({ className }: { className?: string }) {
  return <img src="/icon-192.png" width={192} height={192} alt="" aria-hidden draggable={false} className={cn("rounded-[22%]", className)} />;
}
