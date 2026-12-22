// Makes the app icon, Android adaptive icon and splash image from the official
// "Zambia Moves You" artwork (../public/brand/zambia-moves-you.png).
//   npm run gen:icons      (uses the website's `sharp` from ../node_modules)
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const sharp = require("../../node_modules/sharp");
const logo = new URL("../../public/brand/zambia-moves-you.png", import.meta.url).pathname;
const out = (f) => new URL(`../assets/${f}`, import.meta.url).pathname;
mkdirSync(new URL("../assets/", import.meta.url).pathname, { recursive: true });

// Logo scaled to fit a box, centred on a transparent or white 1024 square.
async function onCanvas(box, background) {
  const art = await sharp(logo).resize(box, box, { fit: "inside" }).toBuffer();
  return sharp({ create: { width: 1024, height: 1024, channels: 4, background } })
    .composite([{ input: art, gravity: "center" }]).png();
}

await (await onCanvas(800, "#ffffff")).flatten({ background: "#ffffff" }).toFile(out("icon.png"));
// Android crops adaptive icons to a circle/squircle: keep the art inside the central 66%.
await (await onCanvas(640, { r: 0, g: 0, b: 0, alpha: 0 })).toFile(out("android-icon-foreground.png"));
// Themed (monochrome) icon: the logo's shape in one colour.
const art = await sharp(logo).resize(640, 640, { fit: "inside" }).ensureAlpha().toBuffer();
const { width, height } = await sharp(art).metadata();
const silhouette = await sharp({ create: { width, height, channels: 4, background: "#000000" } })
  .composite([{ input: art, blend: "dest-in" }]).png().toBuffer();
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: silhouette, gravity: "center" }]).png().toFile(out("android-icon-monochrome.png"));
await sharp(logo).resize(600, 600, { fit: "inside" }).png().toFile(out("splash-icon.png"));
await sharp(logo).resize(48, 48, { fit: "inside" }).png().toFile(out("favicon.png"));
console.log("Icons written to mobile/assets/");
