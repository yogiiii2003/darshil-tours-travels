# Project context: Darshil Tours and Travels website

Read this first. It is the full handover: what was built, every business rule, how to change things, and what's pending.
Also read `AGENTS.md`: Next.js 16 has breaking changes, so check `node_modules/next/dist/docs/` before writing Next code.

## Status (last updated 2026-12-04)
- **LIVE:** https://darshil-tours.netlify.app. Public, and booking emails work.
- **Code:** https://github.com/yogiiii2003/darshil-tours-travels (PRIVATE, user's PERSONAL account).
- **Auto-deploy:** the Netlify project `darshil-tours` (team "Yogi Khokrale's team") is linked to the repo, so **push to `main` → Netlify builds and publishes in ~1–3 min.**
- Booking emails go through EmailJS (free plan) to the business Gmail. Tested end to end; the email arrives with the correct layout.

## How to make a change (the normal workflow)
1. Edit the code. Run `npx tsc --noEmit` and `npm run build`, which must produce 22 static pages (11 place pages since 2026-12-04).
2. Optionally check visually: serve `out/` with `python3 -m http.server 4173`; playwright-core lives in the scratchpad (see Gotchas).
3. **Commit and push ONLY when the user asks.** Never commit or push `CLAUDE.md`; keep notes changes local and staged (user preference, 2026-12-04). After an approved push, Netlify auto-deploys. Then verify the live site with `curl`. Add `-H 'Cache-Control: no-cache'` and a `?v=random` query, because the CDN can serve an old copy for a minute.
4. Commit message footer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

### Git / GitHub: IMPORTANT
- This Mac has 2 GitHub accounts. **yogik-nova = WORK. Never use it for this project.** **yogiiii2003 = personal** (display name "Yogi Khokrale").
- The `gh` active account must stay **yogik-nova** (work). Don't switch it.
- This repo is already pinned to the personal account through repo-local git config:
  - `user.name "Yogi Khokrale"`
  - `user.email 142893831+yogiiii2003@users.noreply.github.com`
  - a credential helper that runs `gh auth token -u yogiiii2003`
  - remote `https://yogiiii2003@github.com/yogiiii2003/darshil-tours-travels.git`

  Plain `git push` therefore goes to the personal account.
- For `gh` commands on this repo, prefix them with `GH_TOKEN="$(gh auth token -h github.com -u yogiiii2003)"`.
- A copy was pushed to the work account by mistake (`yogik-nova/darshil-tours-travels`). The user was told to delete it manually under Settings → Danger Zone, because the work token lacks `delete_repo`. It may still exist.

## What this is
- A frontend-only marketing site for the user's cousin's tours and travels business in Lonavala, Maharashtra.
- Goals: heavy, smooth animations; top-quality UI/UX; mobile-first; "best in the business across Lonavala".
- The user wants **everything FREE**: Netlify free plan, EmailJS free plan (200 emails/month), no paid domain yet.

## Business rules (confirmed by the cousin; do NOT invent beyond these)
**Contact details**
- Brand: "Darshil Tours and Travels", editable in `config/business.ts`.
- **"Darshil" is the BRAND, not a person.** Never write "Hi Darshil" or "choose Darshil". WhatsApp prefill messages start with just "Hi!".
- Owner and founder: **Akshay Dalvi** (`ownerName`). His photo is at `assets/photos/team/owner.jpg`. The car in it has an official-looking flag and star plate; the user said to keep the photo for now.
- Tagline (chosen by Claude): "We drive. You wander." Backup: "Every bend, a better view."
- Address: Shirur Villa, Old Khandala Road, Lonavala 410401.
- Phone and WhatsApp: 9067490364. Open 24×7.
- The email is in `config/business.ts`; it is also the EmailJS recipient.
- No social links yet.

**Services**
- Local sightseeing and outstation tours
- One-way and round trips
- Airport transfers (all airports, plus railway and bus stations)
- Family, corporate and group tours
- Customised packages

**Vehicles and drivers**
- All cars, tempo, bus and AC bus. Say "all will be arranged"; never give fleet numbers.
- Groups up to about 21.
- Drivers speak Hindi and Marathi and double as guides. Never show a driver count.

**Pricing: 5 sightseeing packages (from the cousin, 2026-12-04; replaced the old ₹599 "Classic Lonavala Day")**
- ALL package data lives in `data/packages.ts`: names, durations, places, prices per vehicle (Sedan = Dzire, SUV = Ertiga, Bus = 14/17/20 seater, shown as a range), and the "Good to know" notes. Change prices only there.
  1. Full Sightseeing, 5 hrs: Sedan 1850, SUV 2150, Bus 4500–6000. 10 core places: Lonavala Lake, Bhushi Dam, Lions Point, Shooting Point, Wax Museum, Narayani Dham, Khandala Lake (boating), Sunset Point, Rajmachi Garden, Mapro Garden.
  2. Deluxe, 6 hrs: 2550 / 2950 / 5000–6500. Core 10 + Karla or Bhaja Caves.
  3. Lohagad Package, 5 hrs: 2200 / 2500 / 5000–6000. Lohagad Fort, Bhaja Caves, Pawna Lake, Bhaja Waterfall (rainy season).
  4. Super Deluxe, 8 hrs: 3250 / 3650 / 6500–8000. Core 10 + Bhaja Caves, Lohagad Fort, Dinosaur Park.
  5. Premium Deluxe, 2 days (5 + 6 hrs): 4000 / 4500 / 9000–11000. Day 1 core 10; Day 2 Bhaja/Karla Caves, Lohagad Fort, Pawna Lake, Dinosaur Park.
- The cousin's message had typos; normalised: sitar→seater, gardan→Garden, lack→Lake, Lohgad→Lohagad, Bhaje→Bhaja, desite→Dzire; Sunset Point was listed twice in package 1 (deduped).
- Notes from the cousin: toll & parking INCLUDED; extra hours / waiting ₹250–500; extra requirements charged extra; experienced drivers; all types of taxis.
- Kept from before: entry tickets, boating and food paid separately. Prices vary by season/holidays (not stated on site).
- **NO free pickup**: the cousin asked to remove every "free pickup" claim (2026-12-04). Say **"Advance booking available"** instead (means booking ahead, NOT advance payment).
- CONFIRMED by the cousin (2026-12-04): prices are per vehicle TYPE. **Sedan = any 5-seater car; SUV = any 7-seater (Ertiga, Innova Crysta…)**, so the booking form's "Innova / Crysta" gets the SUV price. ₹250–500 is **per hour**. Toll & parking are included **only in packages** (transfers/outstation: extra).
- Rajmachi Garden links to the `rajmachi-point` page. Tiger Point is in NO package; the cousin said keep it as a custom-plan place. Lions Point and Dinosaur Park got their own pages (2026-12-04). **Shooting Point: no page** (cousin's choice); it stays plain text.
- Nearby places for custom plans cost extra by distance (`data/extras.ts`). Stops with `extra:` in packages.ts are hidden from the booking form's add-ons when the chosen package includes them.

**PAYMENT: never mention payment timing.**
- The cousin corrected (2026-12-04) that "pay after trip / no advance" is NOT accurate, and every such claim was removed from the whole site. The policy is unknown, so don't invent one. There is no payment FAQ until the cousin supplies the real policy.
- What the site says: the fare and vehicle are confirmed with the customer on call or WhatsApp before the trip.
- "Advance booking available" is about booking ahead only. Never turn it into anything about paying in advance.

**Booking, cancellation and trust content**
- Cancellation: inform in advance; terms depend on the case. One day's notice is fine if a vehicle is available.
- Show only "50+ trips".
- No Google rating and no fake reviews. `data/reviews.ts` is empty, so the Reviews section stays hidden until real reviews are added.
- No tie-ups, no offers, no corporate contracts, no hotels or villas (transport only). English only.

**11 place pages** (`data/places.ts`), in route order: Narayani Dham, Wax Museum, Mapro Garden, Khandala Lake (boating), Rajmachi Point, Lonavala Lake, Bhushi Dam, Tiger Point, Lions Point, Sunset Point, then Dinosaur Park (order 11). Each page shows which packages include it.
- Dinosaur Park = Rainbow Land, Aundholi, ~10 km from Lonavala near Pawna Lake. It has no `map` (it's off the town loop) and uses `area: "Near Pawna Lake"` instead of "Stop N of 10". `routePlaces` = places with a map position (used by the route map).
- Lions Point was removed from `data/extras.ts` (now a place page and part of every core package).
- Photos (Wikimedia Commons, in `credits.json`): Lions Point = "Lions Point - India.jpg" by Heath Cajandig, CC BY 2.0. **Dinosaur Park = a STAND-IN photo** from Indroda Dinosaur Park, Gandhinagar (FabSubeject, CC BY-SA 3.0); no free photo of the Lonavala park exists. Replace it with the cousin's own photo when possible.

## Stack
- Next.js 16.5 App Router with `output: "export"`, `trailingSlash`, unoptimized images.
- React 19.3, TypeScript 5.9 (not TS 7).
- Tailwind v4.3: CSS-first `@theme` in `app/globals.css`.
- GSAP 3.15 with ScrollTrigger and `@gsap/react`; uses `gsap.matchMedia` for desktop and reduced-motion branches.
- Lenis 1.3, driven by the GSAP ticker. Smooth scrolling is desktop-wheel only; touch scrolling stays native.
- Motion 14 (`motion/react`), with `MotionConfig reducedMotion="user"`.
- Forms: react-hook-form, zod 4, and `@emailjs/browser` loaded with a dynamic import. The form falls back to WhatsApp `wa.me`.
- Images: sharp scripts (see below).
- Fonts: Fraunces (display) and Plus Jakarta Sans (body).
- Palette: forest green, marigold, cream, sand, ink, mist. The logo itself is navy and blue; the user may later want the site colours to match it.

## Scripts
- `npm run dev` runs http://localhost:3000.
- `npm run build` writes the static site to `out/`.
- `npm run images`: `scripts/optimize-images.mjs` turns `assets/photos/<folder>/*.jpg` into `public/images/<folder>/<name>-<w>.webp` and writes `lib/image-manifest.json` (widths, ratio, blur placeholder). Photos smaller than the biggest width tier also get their native width.
- `npm run brand`: `scripts/make-brand.mjs` builds from `assets/brand/logo.png` (1672×941, white background; since 2026-12-04 the version with "LONAVALA" at the bottom):
  - `public/brand/logo-nav-{320,640}.webp`: crop of scene + "Darshil" + "TOURS TRAVELS", with the background made transparent. The tagline and "LONAVALA" are left out on purpose: at the ~52px menu-bar height they'd be ~3px tall.
  - `public/brand/logo-full-{480,960}.webp` and `logo-full.png`: the full logo.
  - The favicon set: `favicon.ico`, `icon-32/192/512.png` and `apple-touch-icon.png`. These use the script "D" cut out by its navy colour, on a white rounded tile with the orange sun.
  - `public/og.jpg` (1200×630 share image): the hero photo plus the logo card.

  The crop boxes in the script are tuned to this logo.

## File map
**Settings and data**
- `config/business.ts` is the SINGLE settings file:
  - `name`, `shortName`, `ownerName`, `tagline`
  - phone, email, address
  - `tripsCompleted` (`startingPrice` was removed; prices live in `data/packages.ts`)
  - `siteUrl` = `https://darshil-tours.netlify.app`. This drives canonical URLs, og:image, the sitemap and robots. Change it if a domain is bought.
  - `googleVerification` (empty; paste the Search Console HTML-tag `content` value here)
  - `links.*`, `emailjsConfig`
- `data/`:
  - `packages.ts`: the 5 packages + notes; helpers `priceFor`, `packagesFrom` ("₹1,850"), `packagesWithPlace`, `tierForVehicle`, `includedExtras`.
  - `places.ts`: the 9 places, with map x/y.
  - `services.ts`: 6 services.
  - `fleet.ts`: includes `suggestVehicle`.
  - `extras.ts`: nearby places.
  - `journeys.ts`
  - `faqs.ts`: no payment FAQ. Prices in the cost FAQ come from `packages.ts`.
  - `reviews.ts`: empty.
  - `nav.ts`

**Lib**
- `lib/booking.ts`:
  - `bookingSchema` (`plan` = a package id or `"custom"`, default `"full"`), `conditionalErrors`, `stepFields`
  - `packageFare` / `planLabel`: e.g. "Deluxe Sightseeing · 6 hours · SUV ₹2,950". This goes into the existing `{{plan}}` EmailJS variable, so the EmailJS template did NOT need changing.
  - `bookingLines`, `whatsappMessage`
  - `emailParams()`: every booking field as its own EmailJS variable; empty fields are `""`; `reply_to` falls back to the business email.
- `lib/emailjs.ts`: `sendBookingEmail`, with a 10-second throttle.
- `lib/utils.ts`: `bookingHref` builds the `/contact/?trip=…&plan=<package id>&vehicle=…&pickup=…#book` prefill URL (old `plan=classic` links map to `full`).

**Layout and UI components**
- `components/layout/`:
  - `Providers.tsx`: Lenis plus the page-transition curtain, which shows `LogoCard`.
  - `Navbar.tsx`: `<Logo light>` gives a white card over photos; scrolled, the logo is transparent on the cream glass bar.
  - `Chrome.tsx`: preloader with `LogoCard`, mobile bottom bar, floating WhatsApp button.
  - `Footer.tsx`: `LogoCard`.
- `components/ui/Logo.tsx`: `Logo` (nav crop), `LogoCard` (full logo on a white card for dark backgrounds), `LogoIcon`.
- Other UI components: `Photo` (manifest srcset), `Motion` (Reveal, Stagger, SplitText with `*accent*`, Counter, TiltCard, Magnetic), `Button`, `Bits`, `TLink`.

**Home page sections** (`components/home/`)
- `Hero.tsx`: QuickBook "Where to next?" box, styled with the `glass-card` utility in `globals.css` (gradient edge, top highlight, darker tint; the user wanted it less washed-out but still see-through).
- `PlacesScroller.tsx`: pinned horizontal scroll on desktop.
- `Packages.tsx`: the package cards with a Sedan/SUV/Bus switch; used on the home page and `/sightseeing/`.
- `ClassicDay.tsx`: now only the "Places guide" route map (no price card); used on `/sightseeing/` only.
- `FleetShowcase.tsx` and `VehicleArt.tsx`
- `Sections.tsx`: Extras and Journeys.
- `Trust.tsx`:
  - WhyUs: the big tile reads "Your day, your way."; stats are trips, 24×7, number of packages, and most places in one day.
  - HowItWorks, Reviews (hidden while empty), CTABand.
- `FAQ.tsx`

**Booking**
- `components/booking/BookingForm.tsx`: 3 steps, URL prefill, honeypot field, live summary. Success states: sent, whatsapp, error.

**Pages** (`app/`)
- home, `sightseeing`, `places/[slug]` (9 pages), `services`, `fleet`, `about`, `contact`, `credits` (noindex), `not-found`.
- `about` includes a "Meet the founder" section, shown when `ownerName` is set.
- Every page has `alternates.canonical`.
- `layout.tsx`: metadata, the favicon set, og image `/og.jpg`, optional verification, and TravelAgency JSON-LD (logo, founder, address, hours).

**Docs**
- `README.md`: the owner-facing guide (editing, photos, logo, EmailJS, deploy, Google).
- `docs/EMAILJS-SETUP.md`: the setup guide.
- `docs/emailjs-template.html`: the email template, pasted WHOLE into EmailJS's code editor.
- `netlify.toml`:
  - build `npm run build`, publish `out`, Node 22
  - `NETLIFY_NEXT_PLUGIN_SKIP=true` (plain static site)
  - the 3 `NEXT_PUBLIC_EMAILJS_*` values (public by design); `.env.local` has the same values for local builds
  - an immutable cache header on `/_next/static/*` only

## EmailJS (free plan)
- Service `service_vr9s2dl`, template `template_zwtnk7q`, public key `qr7kQiEFdhndRl8sF`. These are in `netlify.toml` and `.env.local`.
- Template settings:
  - To: the business Gmail
  - From Name: "Website bookings"
  - Use Default Email Address: ticked
  - Reply To: `{{reply_to}}`
  - Subject: `New booking: {{trip_type}} · {{travel_date}} · {{customer_name}}`
- 200 emails a month. No domain allowlist on the free plan; spam protection is the honeypot plus the throttle. No auto-reply, because it would double the quota use.

## Gotchas already solved
- Spaces in the project path: scripts must use `fileURLToPath(import.meta.url)`.
- Mobile overflow: global `.grid{grid-template-columns:minmax(0,1fr)}` and `input{min-width:0}`.
- zod `superRefine` doesn't run while other fields are invalid, so conditional rules live in `conditionalErrors()` with `setError`.
- Server components must not import data from `"use client"` files. Nav items live in `data/nav.ts`.
- EmailJS template:
  - `{{#x}}…{{/x}}` must sit inside a `<td>`/`<div>`, never between `<tr>`s. The editor's HTML parser moves text found between table rows, which breaks the conditions. Each optional row is its own mini `<table>`.
  - Keep the template file free of comments. The user pastes the whole file, and an unclosed `{{#x}}` inside a comment caused "One or more dynamic variables are corrupted".
- Netlify: new projects are PRIVATE by default (visitors get a 401 "Login Redirect"). Fix it with **Make public**, or Project configuration → General → Visitor access → Project visibility. Already done for `darshil-tours`.
- Netlify's dashboard AI ("Build mode") edits only the deployed files. Never use it; change the source code and push.
- Visual QA: playwright-core is installed in the scratchpad `pw/` folder; scripts must sit inside `pw/` to import it. It drives `/Applications/Google Chrome.app` against `python3 -m http.server 4173` serving `out/`. The scratchpad may be wiped; reinstall with `npm i playwright-core` there if needed. In zsh, don't name a loop variable `path`.

## Pending / next steps (the user will say when)
1. **Add-on features:** the user said "we will take that later". Ask what they want.
2. **Google:**
   - Search Console: the user sends the HTML-tag code → put it in `googleVerification` → push → Verify → submit `sitemap.xml`.
   - Google Business Profile with the website link (most important for local search).
   - README section 5b has the steps.
3. **The cousin's own photos** for the place pages (Dinosaur Park first: its current photo is from a different park). Replace the same filenames in `assets/photos/places/`, run `npm run images`, and remove the matching entries from `assets/photos/credits.json`. The Wax Museum photo is the weakest; the Mapro photo may be from the Panchgani branch.
4. (Done 2026-12-04: vehicle types, per-hour charge, toll only in packages, Tiger Point custom, new pages.)
5. **Real payment policy:** only then add a payment FAQ.
6. **Real reviews** in `data/reviews.ts`; the section appears automatically.
7. **Optional domain** (e.g. darshiltours.in, about ₹700 a year): update `siteUrl` and connect it in Netlify. Ideally do this before Google setup.
8. **Confirm auto-publish:** the push "Docs: site now auto-deploys…" should appear as Published in Netlify Deploys. If Netlify waits for a manual "Publish", enable auto-publishing.
9. **Work-account repo:** the user should delete `yogik-nova/darshil-tours-travels`.
10. **Later ideas:** social links; possibly site colours that match the navy logo.

## How the user works
- Non-technical about hosting, EmailJS and GitHub. Give **step-by-step instructions, ONE step at a time**, and ask them to report what they see; screenshots help. Netlify's UI labels change often, so give alternatives.
- Ask business questions as plain text in chat, all at once, so they can forward them to the cousin. Don't use the AskUserQuestion tool.
- Wants everything free.
- Corrections so far: "Darshil" is not the owner's name; no "pay after trip" claims; never use the work GitHub account.
