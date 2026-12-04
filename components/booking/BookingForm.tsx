"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import {
  MountainSnow, Route, Repeat2, PlaneTakeoff, UsersRound, Sparkles, ArrowRight, ArrowLeft, Check, MapPin, CalendarDays,
  Clock3, Minus, Plus, User, Phone, Mail, MessageSquareText, LoaderCircle, PlaneLanding, Navigation, CarFront, type LucideIcon,
} from "lucide-react";
import {
  airports, bookingDefaults, bookingLines, bookingSchema, conditionalErrors, emailParams, needsDrop, needsReturn, packageFare, stepFields, tripLabel, tripTypes,
  vehicleOptions, whatsappMessage, type Booking, type TripType,
} from "@/lib/booking";
import { getPackage, includedExtras, inr, packages, stopCount } from "@/data/packages";
import { places, getPlace } from "@/data/places";
import { extras } from "@/data/extras";
import { fleet, suggestVehicle } from "@/data/fleet";
import { business, isEmailConfigured, links } from "@/config/business";
import { sendBookingEmail } from "@/lib/emailjs";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/ui/Bits";
import { scrollToTarget } from "@/lib/lenis";
import { cn } from "@/lib/utils";

const tripIcons: Record<TripType, LucideIcon> = {
  sightseeing: MountainSnow,
  "one-way": Navigation,
  "round-trip": Repeat2,
  airport: PlaneTakeoff,
  outstation: Route,
  group: UsersRound,
  custom: Sparkles,
};
const STEPS = ["Your trip", "Route & date", "Your details"];
const placeName = (s: string) => getPlace(s)?.name ?? s;
const extraName = (s: string) => extras.find((e) => e.slug === s)?.name ?? s;
const vehicleMap: Record<string, string> = { sedan: "Sedan", suv: "SUV / MUV", muv: "Innova / Crysta", tempo: "Tempo Traveller", bus: "AC Bus" };

type Status = "idle" | "sending" | "sent" | "whatsapp" | "error";

export function BookingForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState<Status>("idle");
  const [waLink, setWaLink] = useState("");
  const top = useRef<HTMLDivElement>(null);

  const {
    register, control, handleSubmit, watch, setValue, trigger, getValues, setError, clearErrors, reset, formState: { errors },
  } = useForm<Booking>({ resolver: zodResolver(bookingSchema), defaultValues: bookingDefaults, mode: "onTouched" });

  /* Pre-fill from links like /contact/?trip=airport&pickup=…&places=a,b */
  useEffect(() => {
    const trip = params.get("trip");
    if (trip && tripTypes.some((t) => t.id === trip)) setValue("tripType", trip as TripType);
    const placesParam = params.get("places")?.split(",").filter((s) => getPlace(s)) ?? [];
    const extrasParam = params.get("extras")?.split(",").filter((s) => extras.some((e) => e.slug === s)) ?? [];
    if (placesParam.length) setValue("places", placesParam);
    if (extrasParam.length) setValue("extras", extrasParam);
    const plan = params.get("plan");
    if (plan === "custom" || placesParam.length || extrasParam.length) setValue("plan", "custom");
    const pkg = getPackage(plan === "classic" ? "full" : (plan ?? "")); // "classic" = old links
    if (pkg) setValue("plan", pkg.id);
    if ((placesParam.length || extrasParam.length || plan) && !trip) setValue("tripType", "sightseeing");
    const map: [string, keyof Booking][] = [["pickup", "pickup"], ["drop", "drop"], ["date", "date"]];
    map.forEach(([k, f]) => params.get(k) && setValue(f, params.get(k)!));
    const pax = Number(params.get("pax"));
    if (pax > 0) setValue("passengers", Math.min(200, pax));
    const vehicle = params.get("vehicle");
    if (vehicle) setValue("vehicle", vehicleOptions.find((o) => o.toLowerCase().startsWith(vehicle.toLowerCase().slice(0, 5))) ?? "Help me choose");
  }, [params, setValue]);

  const v = watch();
  const suggested = useMemo(() => suggestVehicle(v.passengers), [v.passengers]);
  const inPackage = v.tripType === "sightseeing" ? includedExtras(v.plan) : [];
  const today = new Date().toISOString().split("T")[0];

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    requestAnimationFrame(() => {
      const rect = top.current?.getBoundingClientRect();
      if (rect && (rect.top < 0 || rect.top > window.innerHeight * 0.5)) scrollToTarget(top.current!, { offset: -110 });
    });
  };

  const validateStep = async (s: number) => {
    const ok = await trigger(stepFields[s], { shouldFocus: true });
    const extra = conditionalErrors(getValues()).filter((e) => stepFields[s].includes(e.path));
    extra.forEach((e) => setError(e.path, { type: "custom", message: e.message }));
    return ok && extra.length === 0;
  };

  const next = async () => {
    if (!(await validateStep(step))) return;
    // helpful auto-fill for airport trips
    const vals = getValues();
    if (step === 0 && vals.tripType === "airport" && vals.airport) {
      if (vals.airportDirection === "pickup" && !vals.pickup) setValue("pickup", vals.airport);
      if (vals.airportDirection === "drop" && !vals.drop) setValue("drop", vals.airport);
    }
    go(step + 1);
  };

  const onValid = async (data: Booking) => {
    for (let s = 0; s < 2; s++) {
      if (!(await validateStep(s))) return go(s);
    }
    const lines = bookingLines(data, placeName, extraName);
    const message = whatsappMessage(lines);
    const wa = links.whatsapp(message);
    setWaLink(wa);
    if (data.company) return setStatus("sent"); // bot
    if (!isEmailConfigured) {
      setStatus("whatsapp");
      return;
    }
    setStatus("sending");
    const res = await sendBookingEmail(emailParams(data, lines, placeName, extraName));
    setStatus(res.ok ? "sent" : "error");
  };

  const onInvalid = (errs: FieldErrors<Booking>) => {
    const first = stepFields.findIndex((f) => f.some((k) => errs[k]));
    if (first >= 0 && first !== step) go(first);
  };

  if (status === "sent" || status === "whatsapp" || status === "error") {
    return (
      <Success
        status={status}
        waLink={waLink}
        name={v.name}
        onReset={() => {
          reset(bookingDefaults);
          setStatus("idle");
          go(0);
        }}
      />
    );
  }

  return (
    <div ref={top} className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <form onSubmit={handleSubmit(onValid, onInvalid)} noValidate className="relative overflow-hidden rounded-[32px] border border-forest-900/10 bg-white p-5 shadow-[0_40px_100px_-50px_rgba(16,57,42,0.45)] sm:p-9">
        {/* Progress */}
        <div className="flex items-center gap-2 sm:gap-3">
          {STEPS.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => i < step && go(i)}
              disabled={i > step}
              className="group flex flex-1 flex-col gap-2 text-left disabled:cursor-default"
            >
              <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-forest-900/10">
                <motion.span className="absolute inset-y-0 left-0 rounded-full bg-marigold-500" initial={false} animate={{ width: i < step ? "100%" : i === step ? "50%" : "0%" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
              </span>
              <span className={cn("text-[0.7rem] font-semibold uppercase tracking-wider sm:text-xs", i <= step ? "text-forest-900" : "text-ink/35")}>
                <span className="mr-1 text-marigold-600">0{i + 1}</span> {label}
              </span>
            </button>
          ))}
        </div>

        <div className="relative mt-8 min-h-[420px]">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: d * 60, opacity: 0, filter: "blur(4px)" }),
                center: { x: 0, opacity: 1, filter: "blur(0px)" },
                exit: (d: number) => ({ x: d * -60, opacity: 0, filter: "blur(4px)" }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* ---------------- STEP 1 ---------------- */}
              {step === 0 && (
                <div className="space-y-8">
                  <Field label="What kind of trip?" error={errors.tripType?.message}>
                    <Controller
                      control={control}
                      name="tripType"
                      render={({ field }) => (
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                          {tripTypes.map((t) => {
                            const Icon = tripIcons[t.id];
                            const on = field.value === t.id;
                            return (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                  field.onChange(t.id);
                                  clearErrors(["drop", "places", "airport"]);
                                }}
                                className={cn(
                                  "relative flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300",
                                  on ? "border-forest-800 bg-forest-900 text-cream shadow-lg" : "border-forest-900/10 bg-cream/60 text-forest-900 hover:border-forest-900/30 hover:bg-cream",
                                )}
                                aria-pressed={on}
                              >
                                <Icon className={cn("h-6 w-6", on ? "text-marigold-400" : "text-forest-600")} strokeWidth={1.6} />
                                <span>
                                  <span className="block text-sm font-semibold leading-tight">{t.label}</span>
                                  <span className={cn("mt-0.5 block text-xs", on ? "text-cream/60" : "text-ink/45")}>{t.hint}</span>
                                </span>
                                {on && (
                                  <motion.span layoutId="trip-check" className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-marigold-400 text-forest-950">
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                  </motion.span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    />
                  </Field>

                  <AnimatePresence mode="popLayout" initial={false}>
                    {(v.tripType === "sightseeing" || v.tripType === "custom") && (
                      <motion.div key="sight" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="space-y-6">
                        {v.tripType === "sightseeing" && (
                          <Field label="Choose a package">
                            <div className="grid gap-2.5 sm:grid-cols-2">
                              {[
                                ...packages.map((p) => ({ id: p.id, t: p.name, d: `${p.duration} · ${stopCount(p)} places · from ${inr(p.price.sedan)}` })),
                                { id: "custom", t: "Pick my own places", d: "Only what you love · we'll quote it" },
                              ].map((o) => (
                                <button
                                  key={o.id}
                                  type="button"
                                  onClick={() => {
                                    setValue("plan", o.id as Booking["plan"]);
                                    // drop add-ons the new package already covers
                                    setValue("extras", getValues("extras").filter((s) => !includedExtras(o.id).includes(s)));
                                    clearErrors("places");
                                  }}
                                  className={cn(
                                    "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
                                    v.plan === o.id ? "border-marigold-500 bg-marigold-500/10 ring-1 ring-marigold-500" : "border-forest-900/10 hover:border-forest-900/30",
                                  )}
                                >
                                  <span className={cn("grid h-5 w-5 place-items-center rounded-full border-2", v.plan === o.id ? "border-marigold-600 bg-marigold-500" : "border-forest-900/25")}>
                                    {v.plan === o.id && <span className="h-1.5 w-1.5 rounded-full bg-forest-950" />}
                                  </span>
                                  <span>
                                    <span className="block font-semibold text-forest-900">{o.t}</span>
                                    <span className="text-xs text-ink/50">{o.d}</span>
                                  </span>
                                </button>
                              ))}
                            </div>
                          </Field>
                        )}
                        {(v.plan === "custom" || v.tripType === "custom") && (
                          <Field label="Tap the places you'd like to visit" error={errors.places?.message}>
                            <Controller
                              control={control}
                              name="places"
                              render={({ field }) => (
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-5">
                                  {places.map((p) => {
                                    const on = field.value.includes(p.slug);
                                    return (
                                      <button
                                        key={p.slug}
                                        type="button"
                                        onClick={() => {
                                          field.onChange(on ? field.value.filter((s) => s !== p.slug) : [...field.value, p.slug]);
                                          clearErrors("places");
                                        }}
                                        className={cn("group relative aspect-[4/5] overflow-hidden rounded-2xl text-left transition", on ? "ring-[3px] ring-marigold-500 ring-offset-2" : "")}
                                        aria-pressed={on}
                                      >
                                        <Photo src={p.image} alt="" sizes="160px" className={cn("absolute inset-0 transition duration-500", on ? "scale-105" : "group-hover:scale-105")} />
                                        <span className={cn("absolute inset-0 transition", on ? "bg-forest-950/35" : "bg-gradient-to-t from-forest-950/85 to-forest-950/5")} />
                                        <span className="absolute inset-x-2 bottom-2 text-[0.72rem] font-semibold leading-tight text-cream sm:text-xs">{p.name}</span>
                                        <AnimatePresence>
                                          {on && (
                                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-marigold-500 text-forest-950">
                                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                            </motion.span>
                                          )}
                                        </AnimatePresence>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            />
                          </Field>
                        )}
                        <Field label="Add nearby places" hint="Extra charge depending on distance">
                          <Controller
                            control={control}
                            name="extras"
                            render={({ field }) => (
                              <div className="flex flex-wrap gap-2">
                                {extras.filter((e) => !inPackage.includes(e.slug)).map((e) => {
                                  const on = field.value.includes(e.slug);
                                  return (
                                    <Chip
                                      key={e.slug}
                                      on={on}
                                      onClick={() => {
                                        field.onChange(on ? field.value.filter((s) => s !== e.slug) : [...field.value, e.slug]);
                                        clearErrors("places");
                                      }}
                                    >
                                      {e.name}
                                    </Chip>
                                  );
                                })}
                              </div>
                            )}
                          />
                          {inPackage.length > 0 && (
                            <p className="mt-2.5 text-xs text-ink/50">
                              Already in your package: {inPackage.map(extraName).join(", ")}
                            </p>
                          )}
                        </Field>
                      </motion.div>
                    )}

                    {v.tripType === "airport" && (
                      <motion.div key="air" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="space-y-6">
                        <Field label="Pickup or drop?">
                          <div className="grid grid-cols-2 gap-2.5">
                            {[
                              { id: "pickup", t: "Pick me up from", icon: PlaneLanding },
                              { id: "drop", t: "Drop me at", icon: PlaneTakeoff },
                            ].map((o) => (
                              <button
                                key={o.id}
                                type="button"
                                onClick={() => setValue("airportDirection", o.id as Booking["airportDirection"])}
                                className={cn(
                                  "flex items-center gap-3 rounded-2xl border p-4 text-sm font-semibold transition",
                                  v.airportDirection === o.id ? "border-forest-800 bg-forest-900 text-cream" : "border-forest-900/10 text-forest-900 hover:border-forest-900/30",
                                )}
                              >
                                <o.icon className={cn("h-5 w-5", v.airportDirection === o.id ? "text-marigold-400" : "text-forest-600")} /> {o.t}
                              </button>
                            ))}
                          </div>
                        </Field>
                        <Field label="Which airport or station?" error={errors.airport?.message}>
                          <div className="flex flex-wrap gap-2">
                            {airports.map((a) => (
                              <Chip
                                key={a}
                                on={v.airport === a}
                                onClick={() => {
                                  setValue("airport", a);
                                  clearErrors("airport");
                                }}
                              >
                                {a}
                              </Chip>
                            ))}
                          </div>
                        </Field>
                        <Input icon={PlaneTakeoff} label="Flight / train number" optional placeholder="e.g. 6E 5312" {...register("flight")} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* ---------------- STEP 2 ---------------- */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      icon={MapPin}
                      label={v.tripType === "airport" && v.airportDirection === "pickup" ? "Pickup (airport / terminal)" : "Pickup location"}
                      placeholder="Hotel, villa, station or address"
                      error={errors.pickup?.message}
                      className={needsDrop(v.tripType) ? "" : "sm:col-span-2"}
                      {...register("pickup")}
                    />
                    {needsDrop(v.tripType) && (
                      <Input
                        icon={Navigation}
                        label={v.tripType === "outstation" ? "Destination" : "Drop location"}
                        placeholder={v.tripType === "outstation" ? "e.g. Mahabaleshwar, Goa, Tirupati" : "Where should we drop you?"}
                        error={errors.drop?.message}
                        {...register("drop")}
                      />
                    )}
                  </div>
                  {!needsDrop(v.tripType) && (
                    <Input icon={Navigation} label="Drop location" optional placeholder="Same as pickup" {...register("drop")} />
                  )}
                  <div className={cn("grid gap-5", needsReturn(v.tripType) ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
                    <Input icon={CalendarDays} type="date" min={today} label="Travel date" error={errors.date?.message} {...register("date")} />
                    <Input icon={Clock3} type="time" label="Pickup time" optional {...register("time")} />
                    {needsReturn(v.tripType) && <Input icon={CalendarDays} type="date" min={v.date || today} label="Return date" optional {...register("returnDate")} />}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start">
                    <Field label="Passengers">
                      <Controller
                        control={control}
                        name="passengers"
                        render={({ field }) => (
                          <div className="flex h-14 items-center gap-2 rounded-2xl border border-forest-900/10 bg-cream/60 px-2">
                            <StepBtn label="Fewer" onClick={() => field.onChange(Math.max(1, field.value - 1))}>
                              <Minus className="h-4 w-4" />
                            </StepBtn>
                            <input
                              inputMode="numeric"
                              value={field.value}
                              onChange={(e) => field.onChange(Math.max(1, Math.min(200, Number(e.target.value.replace(/\D/g, "")) || 1)))}
                              className="w-14 bg-transparent text-center font-display text-2xl text-forest-900 focus:outline-none"
                              aria-label="Number of passengers"
                            />
                            <StepBtn label="More" onClick={() => field.onChange(Math.min(200, field.value + 1))}>
                              <Plus className="h-4 w-4" />
                            </StepBtn>
                          </div>
                        )}
                      />
                    </Field>
                    <Field label="Vehicle preference">
                      <div className="flex flex-wrap gap-2">
                        {vehicleOptions.map((o) => {
                          const isSuggested = o === vehicleMap[suggested.id];
                          return (
                            <Chip key={o} on={v.vehicle === o} onClick={() => setValue("vehicle", o)}>
                              {o}
                              {isSuggested && <span className="ml-1.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase text-emerald-700">Fits {v.passengers}</span>}
                            </Chip>
                          );
                        })}
                      </div>
                    </Field>
                  </div>
                </div>
              )}

              {/* ---------------- STEP 3 ---------------- */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input icon={User} label="Your name" placeholder="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
                    <Input icon={Phone} label="Mobile number" placeholder="10-digit mobile" inputMode="tel" autoComplete="tel" prefix="+91" error={errors.phone?.message} {...register("phone")} />
                  </div>
                  <Input icon={Mail} type="email" label="Email" optional placeholder="you@example.com" autoComplete="email" error={errors.email?.message} {...register("email")} />
                  <Field label="Best way to confirm your booking">
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: "whatsapp", t: "WhatsApp", icon: WhatsAppIcon },
                        { id: "call", t: "Phone call", icon: Phone },
                      ].map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setValue("contactVia", o.id as Booking["contactVia"])}
                          className={cn(
                            "flex h-14 items-center justify-center gap-2 rounded-2xl border text-sm font-semibold transition",
                            v.contactVia === o.id ? "border-forest-800 bg-forest-900 text-cream" : "border-forest-900/10 text-forest-900 hover:border-forest-900/30",
                          )}
                        >
                          <o.icon className="h-5 w-5" /> {o.t}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label="Anything else?" hint="Optional — kids, luggage, extra places, special requests">
                    <div className="relative">
                      <MessageSquareText className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-forest-500" />
                      <textarea
                        rows={4}
                        {...register("message")}
                        placeholder="e.g. 2 kids, want to reach Sunset Point by 6 pm…"
                        className="w-full resize-none rounded-2xl border border-forest-900/10 bg-cream/60 py-3.5 pl-12 pr-4 text-forest-900 placeholder:text-ink/35 transition focus:border-marigold-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-marigold-500/15"
                      />
                    </div>
                  </Field>
                  {/* honeypot */}
                  <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("company")} />
                  <p className="text-xs text-ink/50">We&apos;ll confirm the fare and vehicle with you on call or WhatsApp before the trip.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-forest-900/10 pt-6">
          <button
            type="button"
            onClick={() => go(step - 1)}
            className={cn("inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold text-forest-900 transition hover:bg-forest-900/5", step === 0 && "invisible")}
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          {step < 2 ? (
            <button type="button" onClick={next} className="group inline-flex h-14 items-center gap-2 rounded-full bg-forest-900 px-7 font-semibold text-cream transition hover:bg-forest-700 active:scale-[0.98]">
              Continue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex h-14 items-center gap-2 rounded-full bg-marigold-500 px-7 font-semibold text-forest-950 shadow-[0_10px_30px_-10px_rgba(246,168,35,0.8)] transition hover:bg-marigold-400 active:scale-[0.98] disabled:opacity-70"
            >
              {status === "sending" ? <LoaderCircle className="h-5 w-5 animate-spin" /> : isEmailConfigured ? <Check className="h-5 w-5" /> : <WhatsAppIcon className="h-5 w-5" />}
              {status === "sending" ? "Sending…" : "Send booking request"}
            </button>
          )}
        </div>
      </form>

      {/* Live summary */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 overflow-hidden rounded-[32px] bg-forest-900 p-7 text-cream">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-marigold-500/20 blur-2xl" />
          <p className="eyebrow text-marigold-300">Your trip so far</p>
          <dl className="relative mt-6 space-y-4 text-sm">
            <SummaryRow label="Trip" value={tripLabel(v.tripType)} />
            {v.tripType === "sightseeing" && (
              <SummaryRow
                label={v.plan === "custom" ? "Plan" : "Package"}
                value={getPackage(v.plan)?.name ?? `${v.places.length} place${v.places.length === 1 ? "" : "s"} chosen`}
              />
            )}
            {v.extras.length > 0 && <SummaryRow label="Extras" value={v.extras.map(extraName).join(", ")} />}
            {v.tripType === "airport" && v.airport && <SummaryRow label={v.airportDirection === "pickup" ? "From" : "To"} value={v.airport} />}
            <SummaryRow label="Pickup" value={v.pickup} />
            {v.drop && <SummaryRow label="Drop" value={v.drop} />}
            <SummaryRow label="Date" value={v.date ? new Date(v.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""} />
            <SummaryRow label="Guests" value={String(v.passengers)} />
            <SummaryRow label="Vehicle" value={v.vehicle === "Help me choose" ? `${fleet.find((f) => f.id === suggested.id)?.name} (suggested)` : v.vehicle} />
            {v.tripType === "sightseeing" && getPackage(v.plan) && (
              <SummaryRow label="Package price" value={packageFare(v) || "On request for this vehicle"} />
            )}
          </dl>
          <div className="relative mt-7 flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-xs text-cream/70">
            <CarFront className="h-8 w-8 shrink-0 text-marigold-400" strokeWidth={1.4} />
            Advance booking available. We confirm the fare and vehicle with you on call or WhatsApp before the trip.
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- small building blocks ---------------- */
function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
      <dt className="text-cream/50">{label}</dt>
      <dd className="text-right font-medium">
        <AnimatePresence mode="wait">
          <motion.span key={value} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-block">
            {value || <span className="text-cream/30">—</span>}
          </motion.span>
        </AnimatePresence>
      </dd>
    </div>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 flex flex-wrap items-baseline gap-x-2 text-sm font-semibold text-forest-900">
        {label}
        {hint && <span className="text-xs font-normal text-ink/45">{hint}</span>}
      </p>
      {children}
      <ErrorText message={error} />
    </div>
  );
}

function ErrorText({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2 text-sm font-medium text-red-600" role="alert">
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { icon: LucideIcon; label: string; error?: string; optional?: boolean; prefix?: string; className?: string };
function Input({ icon: Icon, label, error, optional, prefix, className, ref, ...rest }: InputProps & { ref?: React.Ref<HTMLInputElement> }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-forest-900">
        {label} {optional && <span className="text-xs font-normal text-ink/40">optional</span>}
      </span>
      <span
        className={cn(
          "flex h-14 items-center gap-3 rounded-2xl border bg-cream/60 px-4 transition focus-within:border-marigold-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-marigold-500/15",
          error ? "border-red-400" : "border-forest-900/10",
        )}
      >
        <Icon className="h-5 w-5 shrink-0 text-forest-500" />
        {prefix && <span className="font-medium text-ink/50">{prefix}</span>}
        <input ref={ref} {...rest} className="h-full w-full min-w-0 bg-transparent text-forest-900 placeholder:text-ink/35 focus:outline-none" aria-invalid={!!error} />
      </span>
      <ErrorText message={error} />
    </label>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
        on ? "border-forest-800 bg-forest-900 text-cream" : "border-forest-900/12 bg-cream/60 text-forest-900 hover:border-forest-900/30",
      )}
    >
      {on && <Check className="-ml-1 mr-1.5 h-3.5 w-3.5 text-marigold-400" strokeWidth={3} />}
      {children}
    </motion.button>
  );
}

function StepBtn({ children, onClick, label }: { children: React.ReactNode; onClick: () => void; label: string }) {
  return (
    <motion.button type="button" whileTap={{ scale: 0.88 }} onClick={onClick} aria-label={label} className="grid h-10 w-10 place-items-center rounded-xl bg-white text-forest-900 shadow-sm transition hover:bg-forest-900 hover:text-cream">
      {children}
    </motion.button>
  );
}

/* ---------------- success ---------------- */
function Success({ status, waLink, name, onReset }: { status: Status; waLink: string; name: string; onReset: () => void }) {
  const first = name.split(" ")[0];
  const copy =
    status === "sent"
      ? { title: `Thank you, ${first}!`, text: "Your booking request is with us. We'll call or WhatsApp you shortly to confirm your vehicle and driver." }
      : status === "whatsapp"
        ? { title: `Almost there, ${first}!`, text: "Your trip details are ready. Tap below to send them to us on WhatsApp — we'll confirm in minutes." }
        : { title: "Hmm, that didn't go through", text: "No worries — send the same details on WhatsApp in one tap, or just give us a call." };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden rounded-[32px] bg-forest-900 px-6 py-14 text-center text-cream sm:px-12"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-marigold-500/20 blur-3xl" />
      <svg viewBox="0 0 100 100" className="relative mx-auto h-24 w-24">
        <motion.circle cx="50" cy="50" r="44" fill="none" stroke="#f6a823" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
        <motion.path
          d={status === "error" ? "M50 30 L50 56 M50 68 L50 70" : "M30 52 L44 66 L72 36"}
          fill="none"
          stroke="#fbf7ef"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        />
      </svg>
      <h3 className="relative mt-8 text-4xl font-medium sm:text-5xl">{copy.title}</h3>
      <p className="relative mx-auto mt-4 max-w-lg text-cream/70">{copy.text}</p>
      <div className="relative mt-9 flex flex-wrap justify-center gap-3">
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-7 font-semibold text-white shadow-lg transition hover:brightness-110">
          <WhatsAppIcon className="h-5 w-5" /> {status === "sent" ? "Also send on WhatsApp" : "Send on WhatsApp"}
        </a>
        <a href={links.call} className="inline-flex h-14 items-center gap-2 rounded-full border border-white/20 px-7 font-semibold transition hover:bg-white/10">
          <Phone className="h-5 w-5" /> {business.phoneDisplay}
        </a>
      </div>
      <button onClick={onReset} className="relative mt-8 text-sm text-cream/50 underline-offset-4 hover:text-cream hover:underline">
        Plan another trip
      </button>
      {/* little car driving off */}
      <motion.div className="pointer-events-none absolute bottom-4 left-0" initial={{ x: "-20%" }} animate={{ x: "110vw" }} transition={{ duration: 4, delay: 1, ease: "easeIn" }}>
        <CarFront className="h-6 w-6 text-marigold-400/60" />
      </motion.div>
    </motion.div>
  );
}
