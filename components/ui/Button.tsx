import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TLink } from "@/components/ui/TLink";

type Variant = "primary" | "dark" | "glass" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-marigold-500 text-forest-950 hover:bg-marigold-400 shadow-[0_10px_30px_-10px_rgba(246,168,35,0.7)]",
  dark: "bg-forest-800 text-cream hover:bg-forest-700",
  glass: "glass text-cream hover:bg-white/15",
  outline: "border border-forest-800/20 text-forest-900 hover:border-forest-800 hover:bg-forest-900 hover:text-cream",
  light: "bg-cream text-forest-900 hover:bg-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
  arrow?: boolean;
  size?: "md" | "lg";
};

/** Pill button with a sliding arrow. Internal links use the page transition. */
export function Button({ href, children, variant = "primary", className, icon, external, arrow = true, size = "md" }: Props) {
  const cls = cn(
    "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold transition-all duration-300 active:scale-[0.97]",
    size === "lg" ? "h-14 px-7 text-[0.98rem]" : "h-12 px-6 text-sm",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {icon}
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative -mr-1 grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-current/10">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-6 group-hover/btn:translate-x-6" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
        </span>
      )}
    </>
  );
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <TLink href={href} className={cls}>
      {inner}
    </TLink>
  );
}
