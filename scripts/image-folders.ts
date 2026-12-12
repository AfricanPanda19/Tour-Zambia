// Creates public/images/<type>/ for every destination type, with a README that
// lists the file name to use for each place. Safe to re-run after adding places:
//   npm run images
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { DESTINATION_CATEGORIES } from "../src/data/categories";
import { DESTINATIONS } from "../src/data/destinations";

const root = path.join(process.cwd(), "public", "images");
mkdirSync(root, { recursive: true });

const rows: string[] = [];
for (const c of DESTINATION_CATEGORIES) {
  const dir = path.join(root, c.slug);
  mkdirSync(dir, { recursive: true });
  if (!existsSync(path.join(dir, ".gitkeep"))) writeFileSync(path.join(dir, ".gitkeep"), "");
  // A place's own folder is the one for its first type. The others also work.
  const places = DESTINATIONS.filter((d) => d.categories[0] === c.id).sort((a, b) => a.name.localeCompare(b.name));
  writeFileSync(path.join(dir, "README.md"), `# ${c.label}: images

Put one photo per place in this folder. It replaces the emoji icon on the
place's card and at the top of its page. Places without a photo keep their icon.

Name each file after the place's page address, with a \`.jpg\`, \`.jpeg\`, \`.png\`,
\`.webp\` or \`.avif\` extension.

| Place | File name |
|---|---|
${places.map((d) => `| ${d.name} | \`${d.slug}.jpg\` |`).join("\n")}

A place that belongs to several types (for example Victoria Falls is also a
heritage site and a river sight) only needs its photo in one of those folders.
See \`../README.md\` for tips on photos.
`);
  rows.push(`| ${c.icon} ${c.label} | \`${c.slug}/\` | ${places.length} |`);
}

writeFileSync(path.join(root, "README.md"), `# Images

One folder per destination type. Open a folder's \`README.md\` for the exact file
name of each place.

| Type | Folder | Places |
|---|---|---|
${rows.join("\n")}

## Tips

- Landscape photos work best (about 3:2 or 16:9). Cards crop to fit, so keep
  the subject near the middle of the picture.
- Any size is fine. The site resizes images for each screen. Under about 3 MB
  is sensible, and 1600 px wide is plenty.
- Only use photos you own or have permission to use.
- After adding or changing images, redeploy (or restart \`npm run dev\`).
- Run \`npm run images\` any time to create missing folders and refresh these guides.
`);
console.log(`Image folders ready in public/images/ (${DESTINATION_CATEGORIES.length} types).`);
