import manifest from "@/lib/image-manifest.json";
import { cn } from "@/lib/utils";

type Entry = { widths: number[]; ratio: number; blur: string };
const images = manifest as Record<string, Entry>;

type Props = {
  /** e.g. "places/bhushi-dam" — matches assets/photos/places/bhushi-dam.jpg */
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** Responsive WebP photo with a blurred placeholder while loading */
export function Photo({ src, alt, sizes = "100vw", className, priority, style, ...rest }: Props & Record<`data-${string}`, string | boolean>) {
  const m = images[src];
  if (!m) return <div className={cn("bg-forest-800", className)} aria-label={alt} />;
  const srcSet = m.widths.map((w) => `/images/${src}-${w}.webp ${w}w`).join(", ");
  const fallback = `/images/${src}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
      style={{ backgroundImage: `url(${m.blur})`, backgroundSize: "cover", backgroundPosition: "center", ...style }}
      {...rest}
    />
  );
}

export const hasPhoto = (src?: string) => Boolean(src && images[src]);
