import type { Metadata } from "next";
import credits from "@/assets/photos/credits.json";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Photo credits", robots: { index: false } };

export default function CreditsPage() {
  return (
    <>
      <PageHero eyebrow="Thank you" title={"Photo *credits.*"} intro="Some photos on this website are shared by photographers under Creative Commons licences. Thank you to each of them." crumbs={[{ href: "/credits/", label: "Credits" }]} />
      <section className="py-20">
        <div className="container-x max-w-4xl">
          <ul className="divide-y divide-forest-900/10 border-y border-forest-900/10">
            {credits.map((c) => (
              <li key={c.image} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="font-display text-lg text-forest-900">{c.title}</span>
                <span className="text-sm text-ink/60">
                  by {c.author || "Unknown"} · {c.license} ·{" "}
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-forest-700 underline underline-offset-4">
                    source
                  </a>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink/50">Photos are resized and cropped for this website. CC BY-SA photos remain under their original licence.</p>
        </div>
      </section>
    </>
  );
}
