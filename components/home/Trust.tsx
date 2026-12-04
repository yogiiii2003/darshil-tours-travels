import { Sparkles, MapPinned, Languages, Receipt, BusFront, Globe2, Clock3, Route, MessageCircle, PhoneCall, Smile, Star, CalendarCheck, Layers } from "lucide-react";
import { business, links } from "@/config/business";
import { reviews } from "@/data/reviews";
import { packages, stopCount } from "@/data/packages";
import { SectionHeading, WhatsAppIcon } from "@/components/ui/Bits";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { DrawLine } from "@/components/home/DrawLine";

const usps = [
  { icon: MapPinned, title: `${packages.length} ready-made packages`, text: "From a 5-hour Lonavala loop to a relaxed 2-day tour, with clear prices for every vehicle." },
  { icon: Languages, title: "Drivers who double as guides", text: `${business.driverLanguages.join(" & ")} speaking locals who know the stories, the chai stops and the shortcuts.` },
  { icon: Receipt, title: "Toll & parking included", text: "Our sightseeing package prices already cover toll and parking. Anything extra is made clear before you go." },
  { icon: CalendarCheck, title: "Advance booking available", text: "Plan ahead and lock in your car and driver for the date. Short notice works too when a vehicle is free." },
  { icon: BusFront, title: "Sedan to AC bus", text: "The right vehicle for two people or a whole wedding party." },
  { icon: Globe2, title: "Lonavala to all of India", text: "Tirupati, Bengaluru, Goa, Shirdi — we've done the long roads." },
];

export function WhyUs() {
  return (
    <section className="relative bg-sand py-24 sm:py-32" id="why-us">
      <div className="container-x">
        <SectionHeading eyebrow="Why travel with us" title={"Why travellers\nchoose *us.*"} />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Hero tile */}
          <Reveal className="lg:row-span-2">
            <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-[32px] bg-marigold-500 p-8 text-forest-950">
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-marigold-300/70 blur-2xl" />
              <Sparkles className="relative h-12 w-12" strokeWidth={1.5} />
              <div className="relative">
                <p className="font-display text-[3.4rem] font-medium leading-[0.95]">
                  Your day,
                  <br />
                  <span className="italic">your way.</span>
                </p>
                <p className="mt-4 max-w-xs text-forest-950/75">
                  Pick one of our sightseeing packages or build your own: stay longer, skip a stop, add Karla Caves or Lohagad. Tell us what you love and we&apos;ll plan around you.
                </p>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid gap-5 sm:grid-cols-2 lg:col-span-2" gap={0.07}>
            {usps.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="group h-full rounded-[28px] border border-forest-900/10 bg-cream p-6 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_25px_50px_-30px_rgba(16,57,42,0.5)]">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-900 text-marigold-400 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-xl font-medium text-forest-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* stats */}
        <Reveal className="mt-5">
          <div className="grid grid-cols-2 overflow-hidden rounded-[32px] bg-forest-900 text-cream md:grid-cols-4">
            {[
              { v: business.tripsCompleted, l: "Happy trips & counting", icon: Route },
              { v: "24×7", l: "Pickups, any hour", icon: Clock3 },
              { v: String(packages.length), l: "Sightseeing packages", icon: Layers },
              { v: String(Math.max(...packages.filter((p) => !p.days).map(stopCount))), l: "Places in one day", icon: MapPinned },
            ].map(({ v, l, icon: Icon }, i) => (
              <div key={l} className={`flex flex-col gap-2 p-7 sm:p-9 ${i % 2 ? "" : "border-r border-white/10"} ${i < 2 ? "border-b border-white/10 md:border-b-0" : ""} ${i === 1 ? "md:border-r" : ""}`}>
                <Icon className="h-5 w-5 text-marigold-400" />
                <Counter value={v} className="font-display text-5xl text-cream sm:text-6xl" />
                <p className="text-sm text-cream/60">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */
const steps = [
  { icon: MessageCircle, title: "Tell us your plan", text: "Fill the booking form, call, or send a WhatsApp — places, date, pickup, number of people." },
  { icon: PhoneCall, title: "We confirm everything", text: "We call or WhatsApp you back with the right vehicle and your driver's details." },
  { icon: Smile, title: "Ride & wander", text: "Your driver picks you up on time. Sit back and enjoy every view — we handle the road." },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 sm:py-32" id="how-it-works">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="How it works" title={"Booked in *three* easy steps."} />
        <div className="relative mt-16">
          <DrawLine />
          <Stagger className="relative grid gap-10 md:grid-cols-3 md:gap-8" gap={0.18}>
            {steps.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem key={title} className="text-center">
                <div className="relative mx-auto grid h-24 w-24 place-items-center rounded-full border border-forest-900/10 bg-cream shadow-[0_20px_40px_-25px_rgba(16,57,42,0.5)]">
                  <Icon className="h-9 w-9 text-forest-700" strokeWidth={1.4} />
                  <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-marigold-500 font-display text-sm font-semibold text-forest-950">{i + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl font-medium text-forest-900">{title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ink/60">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews (hidden until real reviews are added) ---------------- */
export function Reviews() {
  if (!reviews.length) return null;
  return (
    <section className="relative bg-sand py-24 sm:py-32" id="reviews">
      <div className="container-x">
        <SectionHeading eyebrow="Kind words" title={"What our *travellers* say."} />
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <StaggerItem key={r.name + r.text.slice(0, 10)}>
              <figure className="h-full rounded-[28px] bg-cream p-7">
                <div className="flex gap-1 text-marigold-500">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug text-forest-900">“{r.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-ink/60">
                  <span className="font-semibold text-forest-900">{r.name}</span> · {r.city} · {r.trip}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- Closing CTA ---------------- */
export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-forest-950 pb-40 pt-28 text-cream sm:pb-48 sm:pt-36">
      <div className="absolute inset-0">
        <Photo src="places/sunset-point" alt="" sizes="100vw" className="opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-forest-950/60" />
      </div>
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow justify-center text-marigold-300">The hills are calling</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-tight sm:text-7xl">
            Clouds are rolling in. <span className="italic text-marigold-400">Your seat&apos;s waiting.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/contact/#book" size="lg">
              Book my ride
            </Button>
            <Button href={links.call} variant="glass" size="lg" arrow={false} icon={<PhoneCall className="h-5 w-5" />}>
              {business.phoneDisplay}
            </Button>
            <Button href={links.whatsapp(`Hi! I'd like to plan a trip.`)} variant="glass" size="lg" arrow={false} icon={<WhatsAppIcon className="h-5 w-5 text-[#25D366]" />}>
              WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
