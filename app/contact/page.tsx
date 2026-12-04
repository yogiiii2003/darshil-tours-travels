import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { BookingForm } from "@/components/booking/BookingForm";
import { WhatsAppIcon } from "@/components/ui/Bits";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { business, fullAddress, links } from "@/config/business";

export const metadata: Metadata = {
  alternates: { canonical: "/contact/" },
  title: "Contact & Book a Ride",
  description: `Book Lonavala sightseeing, airport transfers and outstation trips with ${business.name}. Call or WhatsApp ${business.phoneDisplay} — ${business.hours}. Advance booking available.`,
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call us", value: business.phoneDisplay, href: links.call, note: business.hours },
    { icon: WhatsAppIcon, label: "WhatsApp", value: business.phoneDisplay, href: links.whatsapp(`Hi! I'd like to plan a trip.`), note: "Fastest replies" },
    ...(business.email ? [{ icon: Mail, label: "Email", value: business.email, href: links.email, note: "For detailed plans" }] : []),
    { icon: MapPin, label: "Visit", value: fullAddress, href: links.mapDirections, note: "Get directions" },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact & booking"
        title={"Let's plan\nyour *ride.*"}
        intro="Fill in a few details and we'll confirm your vehicle, driver and fare on call or WhatsApp."
        image="places/tiger-point"
        crumbs={[{ href: "/contact/", label: "Contact" }]}
      />

      <section className="relative -mt-16 pb-10 sm:-mt-20">
        <div className="container-x">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
            {cards.map(({ icon: Icon, label, value, href, note }) => (
              <StaggerItem key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-[26px] border border-forest-900/10 bg-white p-6 shadow-[0_25px_60px_-35px_rgba(16,57,42,0.45)] transition hover:-translate-y-1"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-900 text-marigold-400 transition group-hover:bg-marigold-500 group-hover:text-forest-950">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink/45">{label}</span>
                  <span className={value.includes("@") ? "mt-1 break-all text-sm font-semibold leading-snug text-forest-900" : "mt-1 font-display text-lg leading-snug text-forest-900"}>{value}</span>
                  <span className="mt-auto flex items-center gap-1.5 pt-3 text-xs text-ink/50">
                    <Clock className="h-3.5 w-3.5" /> {note}
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="book" className="scroll-mt-28 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow text-forest-600">
                <span className="h-px w-8 bg-forest-600/50" />
                Booking request
              </p>
              <h2 className="mt-4 text-4xl font-medium tracking-tight text-forest-900 sm:text-5xl">
                Tell us about your <span className="italic text-marigold-600">trip.</span>
              </h2>
              <p className="mt-3 text-ink/60">Takes under a minute. We reply fast — {business.hours.toLowerCase()}.</p>
            </div>
          </Reveal>
          <Suspense fallback={<div className="h-[600px] animate-pulse rounded-[32px] bg-white" />}>
            <BookingForm />
          </Suspense>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-[32px] border border-forest-900/10 bg-white">
              <div className="grid lg:grid-cols-[1fr_2fr]">
                <div className="p-8 sm:p-10">
                  <h3 className="text-3xl font-medium text-forest-900">Find us in Lonavala</h3>
                  <p className="mt-3 text-ink/60">{fullAddress}</p>
                  <a href={links.mapDirections} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-forest-900 px-5 text-sm font-semibold text-cream transition hover:bg-forest-700">
                    <MapPin className="h-4 w-4" /> Open in Google Maps
                  </a>
                </div>
                <iframe title="Map to our office" src={links.mapEmbed} className="h-80 w-full lg:h-full lg:min-h-[340px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
