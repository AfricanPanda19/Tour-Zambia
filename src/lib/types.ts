// Domain model for Tour Zambia.
// Designed so the demo (list & connect) can grow into live bookings without
// reshaping the data: every bookable listing carries a `booking` config that
// says HOW it can be booked. Today everything is "enquiry".

import type { DestinationCategory } from "@/data/categories";

export type Currency = "ZMW" | "USD";

export type PriceUnit =
  | "per night"
  | "per person per night"
  | "per person"
  | "per day"
  | "per trip"
  | "per seat";

export interface Price {
  amount: number;
  currency: Currency; // the currency the provider actually charges in
  unit: PriceUnit;
  note?: string;
}

/** Where a record came from. Shown in the UI so demo data is never mistaken for verified data. */
export type DataSource = "placeholder" | "public-info" | "scraped" | "provider";

export interface Contact {
  phone?: string;
  whatsapp?: string; // international format, digits only, e.g. 260971234567
  email?: string;
  website?: string;
}

/**
 * How a listing can be booked.
 * - enquiry:  the app connects the traveller to the provider (WhatsApp / email / phone). DEMO SCOPE.
 * - request:  the app collects a booking request; provider confirms in a dashboard.
 * - instant:  the app books live through an integration (e.g. a reservation system API).
 */
export type BookingMode = "enquiry" | "request" | "instant";

export interface BookingConfig {
  mode: BookingMode;
  /** Name of an integration adapter registered in src/lib/booking.ts (future). */
  adapter?: string;
  /** The provider's own ID for this property/product in their reservation system. */
  externalRef?: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Listing {
  id: string;
  slug: string;
  name: string;
  destinationId: string;
  summary: string;
  contact: Contact;
  booking: BookingConfig;
  source: DataSource;
  verified: boolean;
  coordinates?: Coordinates;
  tags?: string[];
}

export type AccommodationType =
  | "lodge"
  | "camp"
  | "hotel"
  | "guesthouse"
  | "backpackers"
  | "campsite"
  | "self-catering";

export type Tier = "budget" | "mid" | "luxury";

export interface Accommodation extends Listing {
  kind: "accommodation";
  type: AccommodationType;
  tier: Tier;
  priceFrom?: Price; // undefined = price on request
  amenities: string[];
}

export type TourCategory =
  | "safari"
  | "adventure"
  | "water"
  | "fishing"
  | "cultural"
  | "scenic-flight"
  | "walking"
  | "birding"
  | "city";

export interface Operator extends Listing {
  kind: "operator";
  categories: TourCategory[];
  /** e.g. Zambia Tourism Agency licence number — to be verified in production. */
  licence?: string;
}

export interface Tour {
  id: string;
  slug: string;
  name: string;
  operatorId: string;
  destinationId: string;
  category: TourCategory;
  duration: string;
  price: Price;
  summary: string;
  seasonalMonths?: number[]; // 1-12; undefined = all year
  booking: BookingConfig;
  source: DataSource;
  verified: boolean;
}

export type LogisticsKind =
  | "car-hire"
  | "4x4-hire"
  | "transfer"
  | "bus"
  | "airline"
  | "charter-flight"
  | "boat";

export interface LogisticsProvider extends Listing {
  kind: "logistics";
  services: LogisticsKind[];
  serviceAreas: string[]; // destination ids
  priceFrom?: Price;
}

export type RainySeasonAccess = "open" | "limited" | "closed";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  province: Province;
  tagline: string;
  summary: string;
  categories: DestinationCategory[]; // a destination can be in several
  /** Used to split a category into major and minor sites (e.g. waterfalls). */
  significance?: "major" | "minor";
  highlights: string[];
  /** Key facts shown as a table, e.g. Height, River, Nearest town. */
  facts?: { label: string; value: string }[];
  /** How to get there, in words. */
  access?: string;
  /** Related destinations shown on the detail page (ids). */
  nearby?: string[];
  /** The zambiatourism.com page this entry is based on. */
  sourceUrl?: string;
  /** Photo shown instead of the emoji icon, when one has been added to public/images/. */
  image?: string;
  /** True when the map position is approximate and needs checking. */
  locationApprox?: boolean;
  bestMonths: number[];
  rainySeason: RainySeasonAccess;
  rainyNote?: string;
  nodeId: string; // road network node used for routing / fuel
  coordinates: Coordinates;
  gradient: [string, string];
  icon: string;
}

export type Province =
  | "Lusaka"
  | "Southern"
  | "Eastern"
  | "Central"
  | "Copperbelt"
  | "Northern"
  | "Muchinga"
  | "Luapula"
  | "North-Western"
  | "Western";

/** An annual traditional ceremony from the Ministry of Tourism calendar. */
export interface Ceremony {
  id: string;
  name: string;
  province: Province;
  district: string;
  chief: string;
  /** The people (tribe) who hold the ceremony. */
  people: string;
  /** Usual month, 1–12; null where the Ministry gives none. */
  month: number | null;
  /** A destination page dedicated to this ceremony. */
  destinationId?: string;
  /** The nearest destination in the app, for directions and stays. */
  near?: string;
}
