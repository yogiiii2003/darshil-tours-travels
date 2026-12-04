export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

/** Build a /contact link that pre-fills the booking form */
export function bookingHref(params: Record<string, string | number | undefined>) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v !== undefined && v !== "" && q.set(k, String(v)));
  const s = q.toString();
  return `/contact/${s ? `?${s}` : ""}#book`;
}

/** "We drive. You wander." → ["We drive.", "You wander."] (first sentence + the rest) */
export function splitTagline(tagline: string): [string, string] {
  const m = tagline.match(/^(.+?[.!?])\s+(.+)$/);
  if (m) return [m[1], m[2]];
  const words = tagline.split(" ");
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
}

/** Same, formatted for <SplitText>: second line in accent italics */
export const taglineForSplit = (tagline: string) => {
  const [a, b] = splitTagline(tagline);
  return `${a}\n${b.split(" ").map((w) => `*${w}*`).join(" ")}`;
};
