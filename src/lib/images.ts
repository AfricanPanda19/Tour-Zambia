// Finds optional photos for destinations. Server-only: reads the public/ folder.
// Drop a file named after the destination's slug into public/images/<folder>/
// and it is used instead of the emoji icon. Missing files fall back to the icon.
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
const FOLDER_BY_CATEGORY: Record<string, string> = { waterfalls: "waterfalls" };

const cache = new Map<string, { at: number; files: Map<string, string> }>();

function filesIn(folder: string) {
  const hit = cache.get(folder);
  // A short cache keeps `npm run dev` fresh without rereading the folder for every card.
  if (hit && Date.now() - hit.at < 2000) return hit.files;
  const dir = path.join(process.cwd(), "public", "images", folder);
  const files = new Map<string, string>();
  if (existsSync(dir)) {
    for (const f of readdirSync(dir)) {
      const ext = path.extname(f).toLowerCase();
      if (EXTENSIONS.includes(ext)) files.set(path.basename(f, path.extname(f)).toLowerCase(), f);
    }
  }
  cache.set(folder, { at: Date.now(), files });
  return files;
}

/** Public URL of the photo for a destination, if one has been added. */
export function destinationImage(d: { slug: string; id: string; categories: readonly string[] }): string | undefined {
  const folder = d.categories.map((c) => FOLDER_BY_CATEGORY[c]).find(Boolean);
  if (!folder) return undefined;
  const files = filesIn(folder);
  const file = files.get(d.slug.toLowerCase()) ?? files.get(d.id.toLowerCase());
  return file ? `/images/${folder}/${encodeURIComponent(file)}` : undefined;
}
