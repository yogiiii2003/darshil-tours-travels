import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { TLink } from "@/components/ui/TLink";
import { LogoCard } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon, Ridges } from "@/components/ui/Bits";
import { business, fullAddress, links } from "@/config/business";
import { services } from "@/data/services";
import { places } from "@/data/places";
import { navItems } from "@/data/nav";
import { splitTagline } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative bg-forest-950 text-cream">
      <Ridges className="absolute bottom-full h-16 sm:h-24" colors={["#10392a", "#0b2a1e", "#06190f"]} />
      <div className="grain relative overflow-hidden">
        {/* Big CTA */}
        <div className="container-x border-b border-white/10 pb-16 pt-14 sm:pt-20">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-marigold-300">
                <span className="h-px w-8 bg-marigold-300/60" />
                Ready when you are · {business.hours}
              </p>
              <h2 className="mt-5 text-5xl font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.5rem]">
                {splitTagline(business.tagline)[0]}
                <br />
                <span className="italic text-marigold-400">{splitTagline(business.tagline)[1]}</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact/#book" size="lg">
                Plan my trip
              </Button>
              <Button href={links.whatsapp(`Hi! I'd like to plan a trip.`)} variant="glass" size="lg" arrow={false} icon={<WhatsAppIcon className="h-5 w-5 text-[#25D366]" />}>
                WhatsApp us
              </Button>
            </div>
          </div>
        </div>

        <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">
          <div>
            <LogoCard className="w-60 sm:w-64" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">{business.description}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-cream/70">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Advance booking available · Open 24×7
            </div>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((n) => (
                <li key={n.href}>
                  <TLink href={n.href} className="text-cream/70 transition hover:text-cream">
                    {n.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <TLink href={`/services/#${s.id}`} className="text-cream/70 transition hover:text-cream">
                    {s.title}
                  </TLink>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">Popular places</h3>
            <p className="mt-4 text-sm leading-7 text-cream/60">
              {places.slice(0, 6).map((p, i) => (
                <span key={p.slug}>
                  <TLink href={`/places/${p.slug}/`} className="transition hover:text-cream">
                    {p.name}
                  </TLink>
                  {i < 5 ? " · " : ""}
                </span>
              ))}
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-marigold-300">Reach us</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={links.call} className="flex items-start gap-3 text-cream/80 hover:text-cream">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-marigold-400" /> {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={links.whatsapp()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-cream/80 hover:text-cream">
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" /> WhatsApp {business.phoneDisplay}
                </a>
              </li>
              {business.email && (
                <li>
                  <a href={links.email} className="flex items-start gap-3 break-all text-cream/80 hover:text-cream">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-marigold-400" /> {business.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3 text-cream/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold-400" /> {fullAddress}
              </li>
              <li className="flex items-start gap-3 text-cream/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-marigold-400" /> {business.hours}
              </li>
            </ul>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Map"
                src={links.mapEmbed}
                className="h-40 w-full grayscale-[0.4] invert-[0.88] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 pb-28 text-xs text-cream/45 sm:flex-row md:pb-7">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <TLink href="/credits/" className="hover:text-cream">
              Photo credits
            </TLink>
            <span>Made with ♥ in Lonavala</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
