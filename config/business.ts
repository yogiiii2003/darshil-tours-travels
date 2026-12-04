/**
 * ============================================================
 *  BUSINESS SETTINGS — change anything here and the whole
 *  website updates (header, footer, contact page, WhatsApp
 *  messages, Google info, emails…).
 * ============================================================
 */

export const business = {
  /** Full business name, shown in the footer, page titles and Google results */
  name: "Darshil Tours and Travels",
  /** Short brand word used in the logo (brand only, never used as a person's name) */
  shortName: "Darshil",
  /** Owner's name for the About page card. Leave "" to show "Locally owned & run" instead. */
  ownerName: "Akshay Dalvi",
  /** Small line under the logo word */
  descriptor: "Tours & Travels",

  /** Main tagline (used in the hero and footer) */
  tagline: "We drive. You wander.",
  /** Supporting line used under section headings and in Google description */
  subline: "Every bend, a better view.",
  /** One-sentence description used for Google / WhatsApp link previews */
  description:
    "Lonavala & Khandala sightseeing, airport transfers, one-way & round trips and outstation tours across India — clean AC cars to AC buses, with local drivers who know every road.",

  /** Phone shown on the site (any format) and the number used for calls */
  phoneDisplay: "+91 90674 90364",
  phone: "+919067490364",
  /** WhatsApp number — country code + number, digits only */
  whatsapp: "919067490364",
  /** Leave empty ("") to hide email everywhere until you have one */
  email: "akshaydalvi0012@gmail.com",

  address: {
    line1: "Shirur Villa, Old Khandala Road",
    city: "Lonavala",
    state: "Maharashtra",
    pincode: "410401",
  },
  /** What Google Maps should search for in the embedded map */
  mapQuery: "Old Khandala Road, Lonavala, Maharashtra 410401",

  hours: "Open 24×7",

  /** Sightseeing "starting from" price in ₹ — set to null to hide it */
  startingPrice: 599 as number | null,

  /** Trust numbers (only show real numbers) */
  tripsCompleted: "50+",
  driverLanguages: ["Hindi", "Marathi"],

  /** Your live website address, e.g. "https://darshil-tours.netlify.app" (used for Google + link previews) */
  siteUrl: "https://darshil-tours.netlify.app",
  /** Google Search Console → "HTML tag" verification: paste ONLY the content="…" value here, e.g. "AbC123…" */
  googleVerification: "",

  /** Social links — leave "" to hide an icon */
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
    google: "",
  },
} as const;

/** Formatted full address */
export const fullAddress = `${business.address.line1}, ${business.address.city}, ${business.address.state} ${business.address.pincode}`;

/** Pre-built links */
export const links = {
  call: `tel:${business.phone}`,
  whatsapp: (message?: string) =>
    `https://wa.me/${business.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`,
  email: business.email ? `mailto:${business.email}` : "",
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`,
  mapDirections: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`,
};

/** EmailJS keys come from .env.local (see .env.example). Until filled, the form uses WhatsApp. */
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
};
export const isEmailConfigured = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey,
);
