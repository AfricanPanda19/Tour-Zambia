/**
 * Polite public-data scraper for provider websites.
 *
 *   npm run scrape                # uses scripts/sources.json
 *   npm run scrape -- my.json     # custom source list
 *
 * For each URL it:
 *   1. checks robots.txt and skips the page if crawling is disallowed
 *   2. fetches the page (one request every 2 seconds, identified user agent)
 *   3. pulls FACTS only: name, phone, email, website, coordinates, from schema.org
 *      JSON-LD (most hotel and lodge sites publish this), then Open Graph tags,
 *      then tel:/mailto: links
 *   4. merges results into src/data/scraped.json, which the app reads at build time
 *
 * Descriptions are cut to a short snippet and should be rewritten before launch.
 * Don't republish copyrighted text or photos. Always check a site's terms first,
 * and prefer a data agreement with the provider wherever possible.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";
import type { ScrapedRecord } from "../src/lib/repo";

interface Source { url: string; destinationId: string; type?: ScrapedRecord["type"]; tier?: ScrapedRecord["tier"] }

const UA = "TourZambiaBot/0.1 (directory listing; respects robots.txt)";
const OUT = path.join(process.cwd(), "src/data/scraped.json");
const DELAY_MS = 2000;
const LODGING = /^(LodgingBusiness|Hotel|Resort|Motel|Hostel|Campground|BedAndBreakfast|LocalBusiness|TravelAgency|TouristAttraction)$/;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function allowedByRobots(url: URL): Promise<boolean> {
  try {
    const res = await fetch(new URL("/robots.txt", url), { headers: { "User-Agent": UA } });
    if (!res.ok) return true;
    let applies = false;
    const disallow: string[] = [];
    for (const raw of (await res.text()).split("\n")) {
      const line = raw.split("#")[0].trim();
      const [k, ...rest] = line.split(":");
      const v = rest.join(":").trim();
      if (/^user-agent$/i.test(k)) applies = v === "*" || UA.toLowerCase().includes(v.toLowerCase());
      else if (applies && /^disallow$/i.test(k) && v) disallow.push(v);
    }
    return !disallow.some((p) => url.pathname.startsWith(p));
  } catch {
    return true;
  }
}

function fromJsonLd($: cheerio.CheerioAPI) {
  const nodes: Record<string, unknown>[] = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const data = JSON.parse($(el).text());
      const walk = (x: unknown) => {
        if (Array.isArray(x)) x.forEach(walk);
        else if (x && typeof x === "object") {
          const o = x as Record<string, unknown>;
          nodes.push(o);
          if (o["@graph"]) walk(o["@graph"]);
        }
      };
      walk(data);
    } catch { /* malformed JSON-LD */ }
  });
  const biz = nodes.find((n) => [n["@type"]].flat().some((t) => typeof t === "string" && LODGING.test(t)));
  if (!biz) return {};
  const geo = biz.geo as { latitude?: number | string; longitude?: number | string } | undefined;
  return {
    name: biz.name as string | undefined,
    phone: biz.telephone as string | undefined,
    email: (biz.email as string | undefined)?.replace(/^mailto:/, ""),
    website: biz.url as string | undefined,
    summary: biz.description as string | undefined,
    lat: geo?.latitude != null ? +geo.latitude : undefined,
    lng: geo?.longitude != null ? +geo.longitude : undefined,
  };
}

async function scrape(src: Source): Promise<ScrapedRecord | null> {
  const url = new URL(src.url);
  if (!(await allowedByRobots(url))) { console.warn(`  skipped (robots.txt): ${url}`); return null; }
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html" } });
  if (!res.ok) { console.warn(`  HTTP ${res.status}: ${url}`); return null; }
  const $ = cheerio.load(await res.text());
  const ld = fromJsonLd($);
  const name = ld.name ?? $('meta[property="og:site_name"]').attr("content") ?? $('meta[property="og:title"]').attr("content") ?? $("title").text().split(/[|–-]/)[0];
  if (!name?.trim()) { console.warn(`  no name found: ${url}`); return null; }
  const tel = $('a[href^="tel:"]').first().attr("href")?.replace("tel:", "");
  const mail = $('a[href^="mailto:"]').first().attr("href")?.replace("mailto:", "").split("?")[0];
  const desc = ld.summary ?? $('meta[name="description"]').attr("content") ?? $('meta[property="og:description"]').attr("content");
  return {
    name: name.trim(), destinationId: src.destinationId, kind: "accommodation", type: src.type, tier: src.tier,
    summary: desc ? desc.trim().slice(0, 200) : undefined,
    website: ld.website ?? url.origin, phone: ld.phone ?? tel, email: ld.email ?? mail, lat: ld.lat, lng: ld.lng,
    sourceUrl: url.href, scrapedAt: new Date().toISOString(),
  };
}

async function main() {
  const file = process.argv[2] ?? path.join(process.cwd(), "scripts/sources.json");
  const sources = (JSON.parse(await readFile(file, "utf8")) as Source[]).filter((s) => !s.url.includes("example-"));
  const existing: ScrapedRecord[] = JSON.parse(await readFile(OUT, "utf8").catch(() => "[]"));
  const byUrl = new Map(existing.map((r) => [r.sourceUrl, r]));
  console.log(`Scraping ${sources.length} source(s)…`);
  for (const [i, s] of sources.entries()) {
    console.log(`[${i + 1}/${sources.length}] ${s.url}`);
    try {
      const rec = await scrape(s);
      if (rec) { byUrl.set(rec.sourceUrl, rec); console.log(`  ✓ ${rec.name}`); }
    } catch (e) { console.warn(`  failed: ${(e as Error).message}`); }
    await sleep(DELAY_MS);
  }
  await writeFile(OUT, JSON.stringify([...byUrl.values()], null, 2) + "\n");
  console.log(`Wrote ${byUrl.size} record(s) to ${path.relative(process.cwd(), OUT)}`);
}

main();
