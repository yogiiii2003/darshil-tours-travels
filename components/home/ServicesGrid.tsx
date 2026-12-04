import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/Bits";
import { Stagger, StaggerItem, TiltCard } from "@/components/ui/Motion";
import { TLink } from "@/components/ui/TLink";
import { bookingHref, cn } from "@/lib/utils";

export function ServicesGrid() {
  return (
    <section className="topo relative py-24 sm:py-32" id="services">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={"Every kind of ride,\none *trusted* team."}
            intro="From a quick station pickup to a 3-state pilgrimage — pick the ride, we'll handle the road."
          />
          <TLink href="/services/" className="group inline-flex items-center gap-2 self-start font-semibold text-forest-800 lg:self-end">
            <span className="border-b border-forest-800/30 pb-0.5 transition group-hover:border-forest-800">All services</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </TLink>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.09}>
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.id}>
                <TiltCard className="h-full">
                  <TLink
                    href={bookingHref({ trip: s.trip })}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-forest-900/10 bg-white/70 p-7 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset] backdrop-blur transition-[box-shadow,background] duration-500 hover:bg-white hover:shadow-[0_30px_60px_-25px_rgba(16,57,42,0.35)]"
                  >
                    {/* cursor spotlight */}
                    <span
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(246,168,35,0.13), transparent 45%)" }}
                    />
                    <div className="flex items-start justify-between">
                      <span className={cn("relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-forest-800", s.accent)}>
                        <Icon className="h-7 w-7 transition-transform duration-700 ease-out-expo group-hover:-rotate-12 group-hover:scale-110" strokeWidth={1.6} />
                      </span>
                      <span className="font-display text-sm text-forest-900/30">0{i + 1}</span>
                    </div>
                    <h3 className="mt-7 text-[1.6rem] font-medium leading-tight text-forest-900">{s.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/60">{s.short}</p>
                    <ul className="mt-6 space-y-2 text-sm text-ink/70">
                      {s.points.slice(0, 3).map((p) => (
                        <li key={p} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-forest-500" /> {p}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-forest-800">
                      Book this ride
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-cream transition-all duration-500 group-hover:w-12 group-hover:bg-marigold-500 group-hover:text-forest-950">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </TLink>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
