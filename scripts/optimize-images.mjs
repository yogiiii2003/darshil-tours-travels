/**
 * Converts every photo in /assets/photos/<folder>/<name>.(jpg|jpeg|png|webp)
 * into responsive WebP files in /public/images/<folder>/ and writes lib/image-manifest.json.
 *
 * To swap a photo: replace e.g. assets/photos/places/bhushi-dam.jpg with your own file
 * (same name), then run:  npm run images
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "assets/photos");
const OUT = path.join(ROOT, "public/images");
const WIDTHS = { hero: [768, 1280, 1920], default: [480, 960, 1600] };
const manifest = {};

for (const folder of fs.readdirSync(SRC)) {
  const dir = path.join(SRC, folder);
  if (!fs.statSync(dir).isDirectory()) continue;
  fs.mkdirSync(path.join(OUT, folder), { recursive: true });
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const name = path.parse(file).name;
    const input = sharp(path.join(dir, file)).rotate();
    const meta = await input.metadata();
    const tiers = WIDTHS[folder] ?? WIDTHS.default;
    const widths = tiers.filter((w) => w <= (meta.width ?? 0));
    // Photo smaller than the biggest size? Also keep it at its own full width so it stays sharp.
    if (widths.length < tiers.length && meta.width && !widths.includes(meta.width)) widths.push(meta.width);
    for (const w of widths) {
      await input.clone().resize({ width: w }).webp({ quality: 74, effort: 5 })
        .toFile(path.join(OUT, folder, `${name}-${w}.webp`));
    }
    const blur = await input.clone().resize(24).blur(2).webp({ quality: 40 }).toBuffer();
    manifest[`${folder}/${name}`] = {
      widths,
      ratio: +((meta.width ?? 1) / (meta.height ?? 1)).toFixed(4),
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    console.log(`✓ ${folder}/${name}  →  ${widths.join(", ")}`);
  }
}
fs.writeFileSync(path.join(ROOT, "lib/image-manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`\nWrote ${Object.keys(manifest).length} images to public/images and lib/image-manifest.json`);
