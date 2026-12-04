# Project context — Darshil Tours and Travels website

Read this first. It records everything decided and built so far. Also read `AGENTS.md`: Next.js 16 has breaking changes, so check `node_modules/next/dist/docs/` before writing Next code.

## What this is
- A frontend-only marketing website for the user's cousin's tours and travels business in Lonavala, Maharashtra.
- Goals: heavy, smooth animations; top-quality UI/UX; mobile-first; "best in the business across Lonavala".
- The site is fully built and verified: `next build` gives 20 static pages, `tsc` is clean, and no console errors appeared at desktop or mobile sizes.
- Run with `npm run dev` (http://localhost:3000). `npm run build` writes the static site to `out/`. `npm run images` regenerates the WebP photos.

## Business rules (confirmed by the cousin — do not invent beyond these)
**Contact details**
- Brand: "Darshil Tours and Travels", editable in `config/business.ts`.
- Tagline (chosen by Claude): "We drive. You wander." Backup: "Every bend, a better view."
- Address: Shirur Villa, Old Khandala Road, Lonavala 410401.
- Phone and WhatsApp: 9067490364. Open 24×7.
- Email: in `config/business.ts`.
- No social links yet.

**Services**
- Local sightseeing and outstation tours
- One-way and round trips
- Airport transfers: all airports, plus railway and bus stations
- Family, corporate and group tours
- Customised packages

**Vehicles and drivers**
- All cars, tempo, bus and AC bus. Say "all will be arranged" and never give numbers.
- Groups up to about 21.
- Drivers speak Hindi and Marathi and act as guides. Never show a driver count.

**Pricing**
- The only price shown is "Starting from ₹599". Show no other prices.
- Prices vary by season and holidays; don't state amounts.
- There is no half-day tier. The basic plan covers all 9 places in 4–5 hours and can be customised.
- Included: fuel, driver allowance and AC. Extra: toll, parking and other costs.
- Pickup is free.
- Extra hour/km charges exist, but never show amounts.
- Nearby places (Karla, Bhaja, Lohagad, Lions Point, Pawna, Kune Falls, Della, Imagicaa) cost extra depending on distance.

**Outstation**
- Trips anywhere in India.
- Featured real trip: AC bus, 17 passengers, Lonavala → Tirupati → Bengaluru.

**Booking**
- PAYMENT: do NOT mention payment timing anywhere. The cousin corrected (2026-12-04) that "pay after trip / no advance" is NOT accurate, and all such claims were removed. The payment policy is unknown, so don't invent one. The fare is confirmed with the customer on call or WhatsApp before the trip.
- Bookings are confirmed by call or WhatsApp.
- Cancellation: inform in advance; terms depend on the case.
- One day's notice is fine if a vehicle is available.

**Trust content**
- Show only "50+ trips".
- No Google rating, no fake reviews (`data/reviews.ts` is empty, so the section stays hidden), no tie-ups, no offers.
- No hotels or villas; transport only.
- English only.
- No corporate contracts.
- "Darshil" is only the BRAND, not the owner's name. Never address or describe anyone as "Darshil" (no "Hi Darshil", no "choose Darshil"). WhatsApp messages start with just "Hi!". The owner's real name isn't known yet: the About page card shows "Locally owned & run" until `ownerName` in `config/business.ts` is filled in. Don't invent claims about the owner.

**9 sightseeing places**, in route order: Narayani Dham, Wax Museum, Mapro Garden, Khandala Lake (boating), Rajmachi Point, Lonavala Lake, Bhushi Dam, Tiger Point, Sunset Point.

## Stack
- Next.js 16.5 App Router with `output: "export"`, `trailingSlash`, unoptimized images.
- React 19.3, TypeScript 5.9 (not TS 7).
- Tailwind v4.3: CSS-first `@theme` in `app/globals.css`.
- GSAP 3.15 with ScrollTrigger and `@gsap/react`; uses `gsap.matchMedia` for desktop and reduced-motion branches.
- Lenis 1.3 smooth scroll, driven by the GSAP ticker; the instance lives in `lib/lenis.ts`.
- Motion 14 (`motion/react`) for reveals, `layoutId`, tilt and magnetic effects; `MotionConfig reducedMotion="user"`.
- Forms: react-hook-form, zod 4, and `@emailjs/browser` loaded with a dynamic import. The form falls back to WhatsApp `wa.me` links.
- Images: sharp. `scripts/optimize-images.mjs` turns `assets/photos/**` into `public/images/**-<w>.webp` and writes `lib/image-manifest.json` (widths, ratio, blur placeholder).
- Fonts: Fraunces (display, italic accents) and Plus Jakarta Sans (body).
- Colour palette: forest (green), marigold (gold), cream, sand, ink, mist.

## File map
**Settings and data**
- `config/business.ts` is the single settings file: name, tagline, phone, email, address, `startingPrice` (set it to `null` to hide), `tripsCompleted`, `siteUrl` (still the `https://example.com` placeholder), `links.*`, `emailjsConfig`, `isEmailConfigured`.
- `data/`:
  - `places.ts`: the 9 places, with map x/y coordinates and `mapStart`.
  - `services.ts`: 6 services.
  - `fleet.ts`: vehicle kinds and `suggestVehicle`.
  - `extras.ts`: nearby places.
  - `journeys.ts`: destinations and `featuredJourney`.
  - `faqs.ts`, `reviews.ts` (empty), `nav.ts`.

**Lib**
- `lib/booking.ts`:
  - trip types, airports, `bookingSchema`, `conditionalErrors`, `stepFields` (3 steps)
  - `needsDrop`/`needsReturn`, `bookingLines`, `whatsappMessage`
- `lib/emailjs.ts`: `sendBookingEmail`. Template variables: customer_name, customer_phone, customer_email, trip_type, travel_date, pickup, drop, passengers, summary, reply_to, business_name.
- `lib/utils.ts`: `cn`, `bookingHref` (builds the `/contact/?…#book` prefill URL), tagline split helpers.
- `lib/hooks.ts` (`useIntroDelay`, `useMediaQuery`), `lib/gsap.ts`.

**Layout and UI components**
- `components/layout/`:
  - `Providers.tsx`: Lenis, the GSAP page-transition curtain and `usePageTransition().navigate`.
  - `Navbar.tsx`: hides on scroll down, glass background, clip-path mobile menu.
  - `Chrome.tsx`: scroll progress, mobile action bar, floating WhatsApp button, preloader (first visit per session only; `html.seen`).
  - `Footer.tsx`.
- `components/ui/`:
  - `TLink.tsx`: link that triggers the page transition.
  - `Logo.tsx`: SVG mark (mountain, sun, dotted road).
  - `Photo.tsx`: srcset from the manifest.
  - `Motion.tsx`: Reveal, Stagger, SplitText (`*word*` = accent, `\n` = line break), Counter, TiltCard, Magnetic.
  - `Button.tsx`, `Bits.tsx`.

**Home page sections** (`components/home/`)
- `Hero.tsx`: Ken Burns, parallax, mist, QuickBook box.
- `ServicesGrid.tsx`
- `PlacesScroller.tsx`: pinned horizontal scroll on desktop, snap carousel on mobile.
- `ClassicDay.tsx`: ₹599 plan card plus an SVG route map that draws on scroll.
- `FleetShowcase.tsx` and `VehicleArt.tsx`: SVG vehicles with spinning wheels.
- `Sections.tsx`: Extras and Journeys.
- `JourneyLine.tsx`
- `Trust.tsx`: WhyUs, HowItWorks, Reviews, CTABand.
- `DrawLine.tsx`, `FAQ.tsx`.

**Booking and shared sections**
- `components/booking/BookingForm.tsx`:
  - 3-step form; URL params prefill it.
  - Per-step validation; an honeypot field.
  - Live summary panel.
  - Success states: sent, whatsapp, error.
- `components/sections/`: `PageHero.tsx`, `TripBuilder.tsx`.

**Pages** (`app/`)
- `page.tsx` (home), `contact/`, `sightseeing/`, `places/[slug]/` (9 static pages), `services/`, `fleet/`, `about/`, `credits/`, `not-found.tsx`.
- `sitemap.ts` and `robots.ts`: force-static.
- `layout.tsx`: TravelAgency JSON-LD.

**Photos and docs**
- `assets/photos/{hero,places,nearby}/*.jpg` are the source photos, all open-licensed. `credits.json` lists them and feeds the /credits page.
- `README.md` is the owner-facing guide: editing, photo swaps, EmailJS setup step by step, deployment, go-live checklist.

## Gotchas already solved
- Spaces in the project path: scripts must use `fileURLToPath(import.meta.url)`.
- Mobile horizontal overflow: global `.grid{grid-template-columns:minmax(0,1fr)}` and `input{min-width:0}` in `@layer base`.
- zod `superRefine` doesn't run while other fields are invalid, so conditional rules live in `conditionalErrors()` with `setError`.
- Server components must not import from `"use client"` files for data. Nav items live in `data/nav.ts`.
- Visual QA setup: playwright-core lives in the scratchpad `pw/` folder and drives `/Applications/Google Chrome.app` against `python3 -m http.server 4173` serving `out/`. In zsh, don't name a loop variable `path`.

- EmailJS template: `{{#x}}…{{/x}}` blocks must sit INSIDE a `<td>`/`<div>`, never between `<tr>`s. The EmailJS editor parses the HTML, and the browser moves text found between table rows above the table, which breaks the conditions (the user hit this). Each optional row is its own mini `<table>`. To verify, parse the template in Chrome first, then render it. Keep the template file free of comments: the user pastes the WHOLE file, and an unclosed `{{#x}}` example inside a comment caused EmailJS's "One or more dynamic variables are corrupted" error.

## Pending (waiting on the user or cousin)
1. EmailJS DONE (2026-12-04): keys in `.env.local` (gitignored; the Service, Template and Public keys are public by design). A test booking returned 200 OK. Static export bakes the keys in at build time, so if the host builds from Git (Vercel or Netlify), add the 3 `NEXT_PUBLIC_EMAILJS_*` variables in the host settings. Guide: docs/EMAILJS-SETUP.md; template: docs/emailjs-template.html (variables from `emailParams()` in lib/booking.ts; reply_to falls back to the business email). User wants EVERYTHING FREE: EmailJS free plan (200 emails/month, no domain allowlist, no auto-reply), free hosting.
2. Owner photo + name DONE (assets/photos/team/owner.jpg, `ownerName`; "Meet the founder" section on About). Real place photos from the cousin. Replace files in `assets/photos/...` (same names), run `npm run images`, and remove the matching entries from `credits.json`. The Wax Museum photo is the weakest; the Mapro photo may be from the Panchgani branch.
3. Confirm whether ₹599 is per person or per car. Competitors charge ₹1,499–3,499 per car.
4. Hosting: Netlify free plan, LINKED TO GITHUB (yogiiii2003/darshil-tours-travels): push to main → auto build and publish; settings and EmailJS keys are in netlify.toml (NETLIFY_NEXT_PLUGIN_SKIP=true, publish out). Drag-and-drop of out/ is now only a fallback (Vercel's free plan is non-commercial, so it's not suitable). Set `siteUrl` to the live address BEFORE submitting to Google: canonical URLs, og:image, the sitemap and robots all derive from it, and now set to https://darshil-tours.netlify.app (live and public since 2026-12-04; Netlify's 'Make public' was needed because new projects are private by default). Google: `googleVerification` in config (the Search Console HTML-tag value) → submit sitemap.xml; Google Business Profile with the website link. README section 5b has the steps. Share image is public/og.jpg (made by `npm run brand`).
5. Real reviews. (Owner photo and logo DONE. Logo source: assets/brand/logo.png → `npm run brand` (scripts/make-brand.mjs) → public/brand/logo-nav-*.webp (menu bar; white card on dark backgrounds), logo-full-*.webp (footer, preloader and page curtain on a white card), favicon.ico, icon-32/192/512 and apple-touch-icon (the script "D" plus the orange sun). Logo colours are navy and blue; the site palette is still forest green and marigold.)
6. Later ideas the user mentioned: social links, Google Business link.

## How the user works
- Ask business questions as plain text in chat, all at once, so the user can forward them to the cousin. Don't use the AskUserQuestion tool.
- The user is non-technical about EmailJS and hosting; give step-by-step instructions.
