# Tour Zambia

A mobile-first web app (installable as a PWA) that helps Zambians and visitors
**find accommodation, plan itineraries, calculate fuel costs, and connect with
tour operators and transport providers** across Zambia. It's built to go with
[zambiatourism.com](https://www.zambiatourism.com/).

> **Demo status:** the app lists providers and connects travellers to them (enquiry
> by WhatsApp or email). All listings, prices, fuel prices and the exchange rate are
> **placeholders**, and every listing in the UI is labelled unverified.

## Features

| Area | What it does |
|---|---|
| **Map** | Interactive map of destinations, main roads (by surface, with dry-season-only tracks) and fuel stops. Route maps also appear in the trip planner, the fuel calculator and on each destination page |
| **Destinations** | 14 destinations across Zambia, with highlights, best months, rainy-season access and drive time from Lusaka |
| **Accommodation** | Filter by destination, type, budget and maximum Kwacha price. Each listing has a detail page and an enquiry form |
| **Tours & operators** | Tours by category and season, with operator profiles |
| **Transport & logistics** | Car and 4x4 hire, buses, domestic and charter flights, transfers |
| **Trip planner** | Multi-stop itinerary: route, driving days (long drives split), fuel cost, suggested stays at your budget level, things to do in season, rainy-season warnings. You can save it, share a link or print it |
| **Fuel calculator** | Any-to-any route, vehicle presets or your own vehicle, provincial pump prices, extra fuel on gravel and 4x4 tracks, return trips, cost per person, and warnings for long stretches without fuel |
| **Currency** | Kwacha first. For providers that charge in USD, the USD price is shown as the real charge, with an approximate Kwacha figure |
| **Loading screen** | A full-screen brand loader between pages, using the "Zambia Moves You" logo (see below) |
| **Offline** | A service worker caches pages you've visited, and saved trips are stored on the device |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Project structure

```
src/
  app/                 pages (Next.js App Router)
    plan/Planner.tsx   itinerary planner (client)
    fuel/FuelCalculator.tsx
  components/          UI: cards, enquiry form, loader, nav, price tag
  data/                seed data: destinations, accommodation, tours, logistics, roads
    scraped.json       output of the scraper, merged in at build time
  lib/
    config.ts          brand, exchange rate, fuel prices, vehicles  ← edit here
    types.ts           domain model
    repo.ts            data access layer (swap for a database later)
    booking.ts         enquiry channels + booking-adapter interface
    routing.ts         route finding + fuel estimation
    currency.ts        ZMW/USD formatting
scripts/scrape.ts      public-data scraper for provider sites
```

## Things to update before a real launch

- **Exchange rate:** `EXCHANGE` in `src/lib/config.ts`. Use the Bank of Zambia rate.
- **Fuel prices:** `FUEL` in `src/lib/config.ts`. Use the Energy Regulation Board's monthly schedule.
- **"Zambia Moves You" logo:** add the official artwork as `public/brand/zambia-moves-you.png` (see `public/brand/README.md`). It isn't included in the repo, and you need permission to use it.
- **Road distances:** `src/data/roads.ts` holds approximate figures. Check them against OSRM or Mapbox. Routes are drawn as straight lines between towns; a routing engine would give the real road shape.
- **Map tiles:** `MAP.tileUrl` in `src/lib/config.ts` uses OpenStreetMap's public tiles, which are fine for a demo. Switch to a commercial tile provider (e.g. Mapbox or MapTiler) before launch.

## Adding real data with the scraper

The scraper extracts **facts only** (name, phone, email, website, coordinates) from
provider websites. It reads schema.org JSON-LD first, then Open Graph tags, then
contact links. It respects `robots.txt` and waits 2 seconds between requests.

1. List the provider pages in `scripts/sources.json`, each with a `destinationId` (and optionally `type` and `tier`).
2. Run `npm run scrape`.
3. Results go to `src/data/scraped.json`. Listings that already exist get their contact details filled in, and new ones are added as "Public info · unverified".

Check each site's terms before scraping. Where you can, get a data agreement with the provider instead.

## Roadmap to live bookings

The data model already supports this, so nothing needs reshaping:

1. **Now: enquiry.** `booking.mode = "enquiry"`. Travellers are handed off to the provider by WhatsApp or email.
2. **Request.** Store enquiries through an API (e.g. Supabase). Providers confirm in a dashboard. Add payments by mobile money (MTN, Airtel, Zamtel) and card through a local gateway.
3. **Instant.** Implement a `BookingAdapter` in `src/lib/booking.ts` for a provider's reservation system (lodge systems such as ResRequest or NightsBridge, or an operator's own API). Then set `booking.adapter` and `booking.externalRef` on each listing that uses it.

Other next steps: a provider portal for claiming and editing listings, accounts, reviews, map views,
local languages (Bemba, Nyanja, Tonga, Lozi), and native apps (wrapping this PWA with Capacitor).
