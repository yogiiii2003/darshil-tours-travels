# Darshil Tours and Travels — website

🌐 **Live site: https://darshil-tours.netlify.app**

A fast, animated, mobile-first website for a Lonavala tours & travels business.
Built with Next.js (static export), Tailwind CSS, GSAP, Motion and Lenis.
Hosted on Netlify (free), **connected to this GitHub repo: every push to `main` rebuilds and publishes the site automatically** (about 1–3 minutes). Build settings and the EmailJS keys are in `netlify.toml`.

---

## 1. Run it on your computer

```bash
npm install        # first time only
npm run dev        # open http://localhost:3000
```

To build the final website files (they go into the `out/` folder):

```bash
npm run build
```

---

## 2. Change business details (name, phone, tagline…)

Everything lives in **one file: `config/business.ts`**

| What | Field |
|---|---|
| Business name | `name`, `shortName`, `descriptor` |
| Tagline (hero + footer) | `tagline` — e.g. `"We drive. You wander."` (first sentence = white line, rest = gold italic line) |
| Phone / WhatsApp | `phoneDisplay`, `phone`, `whatsapp` |
| Email | `email` (leave `""` to hide it everywhere) |
| Address | `address`, `mapQuery` |
| Trips done | `tripsCompleted` |
| Website address | `siteUrl` — **replace `https://example.com` after buying a domain** |

Other content you can edit:

| File | What's inside |
|---|---|
| `data/packages.ts` | **Sightseeing packages: names, hours, places and prices** (Sedan / SUV / Bus) + the "Good to know" notes. Change a price here and it updates everywhere: cards, place pages, booking form, email and WhatsApp |
| `data/places.ts` | The sightseeing places that have their own page (text, tips, best time…). Places off the town loop (like Dinosaur Park) have no map position |
| `data/extras.ts` | Nearby places (Karla Caves, Lohagad…) |
| `data/services.ts` | The 6 services |
| `data/fleet.ts` | Vehicle types |
| `data/journeys.ts` | Outstation destinations + "Recent journey" card |
| `data/faqs.ts` | FAQ questions & answers |
| `data/reviews.ts` | **Real** customer reviews — the Reviews section appears automatically once you add one |

---

## 3. Logo & favicon

The logo lives in **one file: `assets/brand/logo.png`**. To change it, replace that file and run:

```bash
npm run brand
```

This creates the menu-bar logo, the footer logo and every favicon size automatically.
(The crop for the small menu-bar version is set in `scripts/make-brand.mjs`. If the new logo has a very different layout, adjust it there.)

---

## 3b. Replace photos with your own

1. Put your photo in `assets/photos/…` using **the same file name**, e.g. replace
   `assets/photos/places/bhushi-dam.jpg` with your own Bhushi Dam photo.
2. Run:
   ```bash
   npm run images
   ```
   This creates fast, mobile-sized versions automatically.
3. If you replaced a free (Creative Commons) photo with your own, remove its line from
   `assets/photos/credits.json` so it no longer shows on the Photo credits page.

Folders: `hero/` (big homepage photo), `places/` (one photo per place page), `nearby/` (extra places).

---

## 4. Booking form → email (EmailJS, free plan)

Until EmailJS is set up, the booking form still works: it prepares the full trip details and
the customer sends them to your WhatsApp in one tap. Once EmailJS is set up, every booking
**also arrives in your Gmail** as a formatted email with WhatsApp and Call buttons.

👉 **Step-by-step guide: [`docs/EMAILJS-SETUP.md`](docs/EMAILJS-SETUP.md)** (about 10 minutes, ₹0. The free plan includes 200 emails a month.)
Ready-made email design to paste into EmailJS: [`docs/emailjs-template.html`](docs/emailjs-template.html).

---

## 5. Put it online (free, Netlify, automatic)

The site is live at **https://darshil-tours.netlify.app** and the Netlify project is **linked to this GitHub repository**.

**To update the website:** change the code, commit, and **push to `main`**. Netlify builds (`npm run build`) and
publishes the `out` folder by itself in about 1–3 minutes. If a build fails, the previous version stays live. Check
**Deploys** in Netlify for the log.

- Build settings, the Node version and the 3 EmailJS values are in **`netlify.toml`**. They're public by design (they ship in
  the website's JavaScript anyway). If the EmailJS account changes, edit them there **and** in `.env.local`.
- Drag-and-drop of `out` still works as a backup, but normally you don't need it anymore.
- Vercel's free plan is for **non-commercial** use only, so it isn't suitable for this business site.

---

## 5b. Get found on Google (free)

The website is already prepared for Google: page titles and descriptions, a business info card,
a sitemap, one page per sightseeing place, and a share picture for WhatsApp and Facebook (`public/og.jpg`, made by `npm run brand`).

1. **Set the real address first.** Put the live address in `siteUrl` in `config/business.ts`,
   then build and upload again. Until then every page tells Google its address is `example.com`.
2. **Google Search Console** (https://search.google.com/search-console):
   **Add property → URL prefix** → your address → method **HTML tag** → copy only the `content="…"` value
   → paste it into `googleVerification` in `config/business.ts` → build and upload → click **Verify**.
3. In Search Console, open **Sitemaps** → type `sitemap.xml` → **Submit**.
4. In **URL inspection**, paste the home page address → **Request indexing**.
5. **Google Business Profile** (https://business.google.com): create the listing (or claim an existing one)
   with the address, phone, "Open 24 hours" and **the website link**. This is what shows the business on Google
   Maps and in "taxi near me" results. Ask happy customers for Google reviews.

Expect the site to appear in Google within a few days to a couple of weeks. Ranking higher for
"Lonavala taxi" takes months, and reviews on the Business Profile help the most.

---

## 6. Before going live — checklist

- [ ] Set `siteUrl` in `config/business.ts` to the real address (do this BEFORE adding to Google) (free `….netlify.app` or a bought domain)
- [ ] Swap placeholder photos with your own (especially the Wax Museum photo)
- [ ] Add 5–10 real reviews in `data/reviews.ts`
- [ ] Set up EmailJS (section 4 → `docs/EMAILJS-SETUP.md`)
- [ ] Keep package prices in `data/packages.ts` up to date
