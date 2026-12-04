import type Lenis from "lenis";

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (instance = l);
export const getLenis = () => instance;

/** Smoothly scroll to an element / hash / y-position (falls back to native scrolling) */
export function scrollToTarget(target: string | number | HTMLElement, opts: { offset?: number; immediate?: boolean } = {}) {
  const offset = opts.offset ?? -90;
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;
  if (instance) {
    instance.scrollTo(el as HTMLElement | number, { offset: typeof el === "number" ? 0 : offset, immediate: opts.immediate, duration: 1.2 });
    return;
  }
  const y = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: y, behavior: opts.immediate ? "auto" : "smooth" });
}
