/**
 * Builds every logo + favicon file from ONE source image: assets/brand/logo.png
 * Run after replacing the logo:  npm run brand
 *
 * Outputs
 *   public/brand/logo-full-{480,960}.webp / logo-full.png   whole logo (transparent background)
 *   public/brand/logo-nav-{320,640}.webp                    scene + "Darshil" + "TOURS TRAVELS" (for the menu bar)
 *   public/favicon.ico, public/icon-32.png, public/icon-192.png, public/icon-512.png, public/apple-touch-icon.png
 *
 * The crop boxes below are for the current logo (1672×941, with "LONAVALA" at the bottom). If the logo artwork changes, adjust them.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "assets/brand/logo.png");
const OUT = path.join(ROOT, "public/brand");
fs.mkdirSync(OUT, { recursive: true });

const NAV_CROP = { left: 44, top: 30, width: 1576, height: 684 }; // drops the small tagline, swoosh and "LONAVALA" (unreadable at menu-bar size)
const D_SEARCH = { left: 170, top: 410, width: 410, height: 262 }; // where the script "D" lives
const NAVY = "#14265c";
const SUN = "#f7a823";

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

/** Make the white background transparent: flood-fill near-white pixels from the edges,
 *  then soften the 2px rim by "un-blending" it from white so edges stay crisp on any light colour. */
function transparent() {
  const rgba = Buffer.alloc(W * H * 4);
  const bg = new Uint8Array(W * H);
  const isWhite = (i) => data[i * 3] >= 246 && data[i * 3 + 1] >= 246 && data[i * 3 + 2] >= 246;
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || !isWhite(i)) continue;
    bg[i] = 1;
    const x = i % W, y = (i / W) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - W);
    if (y < H - 1) stack.push(i + W);
  }
  const nearBg = (i) => {
    const x = i % W, y = (i / W) | 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && yy >= 0 && xx < W && yy < H && bg[yy * W + xx]) return true;
    }
    return false;
  };
  for (let i = 0; i < W * H; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    let a = 255, R = r, G = g, B = b;
    if (bg[i]) a = 0;
    else if (nearBg(i)) {
      const alpha = Math.max(0, Math.min(1, 1 - Math.min(r, g, b) / 255 + 0.0001));
      const af = Math.max(alpha, 0.0001);
      a = Math.round(Math.min(1, alpha * 1.15) * 255);
      R = Math.round(Math.max(0, Math.min(255, (r - 255 * (1 - af)) / af)));
      G = Math.round(Math.max(0, Math.min(255, (g - 255 * (1 - af)) / af)));
      B = Math.round(Math.max(0, Math.min(255, (b - 255 * (1 - af)) / af)));
    }
    rgba[i * 4] = R; rgba[i * 4 + 1] = G; rgba[i * 4 + 2] = B; rgba[i * 4 + 3] = a;
  }
  return sharp(rgba, { raw: { width: W, height: H, channels: 4 } });
}

const clear = await transparent().png().toBuffer();
const full = await sharp(clear).trim({ threshold: 1 }).png().toBuffer();
await sharp(full).resize({ width: 960 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, "logo-full.png"));
for (const w of [480, 960]) await sharp(full).resize({ width: w }).webp({ quality: 90 }).toFile(path.join(OUT, `logo-full-${w}.webp`));
const nav = await sharp(clear).extract(NAV_CROP).png().toBuffer();
for (const w of [320, 640]) await sharp(nav).resize({ width: w }).webp({ quality: 92 }).toFile(path.join(OUT, `logo-nav-${w}.webp`));

/** Favicon: the logo's script "D" on its own (navy pixels only, largest shape), white rounded tile, orange sun. */
const R = D_SEARCH;
const mask = new Uint8Array(R.width * R.height);
for (let y = 0; y < R.height; y++) for (let x = 0; x < R.width; x++) {
  const i = ((R.top + y) * W + (R.left + x)) * 3;
  const r = data[i], g = data[i + 1], b = data[i + 2];
  if (b - r > 25 && r < 150 && (r + g + b) / 3 < 150) mask[y * R.width + x] = 1;
}
const label = new Int32Array(mask.length).fill(-1);
let best = { size: 0, id: -1 };
for (let s = 0, id = 0; s < mask.length; s++) {
  if (!mask[s] || label[s] !== -1) continue;
  const st = [s]; let size = 0; label[s] = id;
  while (st.length) {
    const p = st.pop(); size++;
    const x = p % R.width, y = (p / R.width) | 0;
    for (const q of [x > 0 && p - 1, x < R.width - 1 && p + 1, y > 0 && p - R.width, y < R.height - 1 && p + R.width])
      if (q !== false && mask[q] && label[q] === -1) { label[q] = id; st.push(q); }
  }
  if (size > best.size) best = { size, id };
  id++;
}
let minx = R.width, miny = R.height, maxx = 0, maxy = 0;
const glyph = Buffer.alloc(R.width * R.height * 4);
for (let p = 0; p < mask.length; p++) if (label[p] === best.id) {
  const x = p % R.width, y = (p / R.width) | 0;
  minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y);
  glyph[p * 4] = 0x14; glyph[p * 4 + 1] = 0x26; glyph[p * 4 + 2] = 0x5c; glyph[p * 4 + 3] = 255;
}
const dPng = await sharp(glyph, { raw: { width: R.width, height: R.height, channels: 4 } })
  .extract({ left: minx, top: miny, width: maxx - minx + 1, height: maxy - miny + 1 })
  .png().toBuffer();

async function icon(size, { rounded = true } = {}) {
  const pad = Math.round(size * 0.14);
  const inner = size - pad * 2;
  const d = await sharp(dPng).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const radius = rounded ? Math.round(size * 0.22) : 0;
  const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" rx="${radius}" fill="#ffffff"/>
    <circle cx="${size * 0.7}" cy="${size * 0.32}" r="${size * 0.2}" fill="${SUN}"/>
  </svg>`;
  return sharp(Buffer.from(bgSvg)).composite([{ input: d, left: pad, top: pad }]).png().toBuffer();
}

const PUB = path.join(ROOT, "public");
const png32 = await icon(32);
const png16 = await icon(16);
await fs.promises.writeFile(path.join(PUB, "icon-32.png"), png32);
await fs.promises.writeFile(path.join(PUB, "icon-192.png"), await icon(192));
await fs.promises.writeFile(path.join(PUB, "icon-512.png"), await icon(512));
await fs.promises.writeFile(path.join(PUB, "apple-touch-icon.png"), await icon(180, { rounded: false }));

// favicon.ico (PNG-in-ICO, 16 + 32 px) for browsers that ask for /favicon.ico directly
const imgs = [png16, png32];
const header = Buffer.alloc(6 + imgs.length * 16);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(imgs.length, 4);
let offset = header.length;
imgs.forEach((buf, k) => {
  const s = k === 0 ? 16 : 32, e = 6 + k * 16;
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(buf.length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += buf.length;
});
await fs.promises.writeFile(path.join(PUB, "favicon.ico"), Buffer.concat([header, ...imgs]));

// Share image for WhatsApp / Facebook / Google link previews: hero photo + logo card, 1200×630 JPG
const HERO = path.join(ROOT, "assets/photos/hero/hero.jpg");
if (fs.existsSync(HERO)) {
  const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#06190f" stop-opacity=".72"/><stop offset=".6" stop-color="#06190f" stop-opacity=".1"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`);
  const logoW = 470;
  const logo = await sharp(full).resize({ width: logoW - 48 }).png().toBuffer();
  const lm = await sharp(logo).metadata();
  const card = await sharp({ create: { width: logoW, height: lm.height + 40, channels: 4, background: "#ffffff" } })
    .composite([{ input: logo, left: 24, top: 20 }]).png().toBuffer();
  const round = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${logoW}" height="${lm.height + 40}"><rect width="${logoW}" height="${lm.height + 40}" rx="28" fill="#fff"/></svg>`);
  const cardR = await sharp(card).composite([{ input: round, blend: "dest-in" }]).png().toBuffer();
  await sharp(HERO).resize(1200, 630, { fit: "cover", position: "attention" })
    .composite([{ input: shade }, { input: cardR, left: 60, top: Math.round((630 - lm.height - 40) / 2) }])
    .jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(ROOT, "public/og.jpg"));
}

const meta = await sharp(full).metadata();
fs.writeFileSync(path.join(OUT, "brand.json"), JSON.stringify({ fullRatio: +(meta.width / meta.height).toFixed(4), navRatio: +(NAV_CROP.width / NAV_CROP.height).toFixed(4) }, null, 2));
console.log(`✓ logo-full (${meta.width}×${meta.height}), logo-nav, favicon.ico, icon-32/192/512, apple-touch-icon`);
