// Seed logistics providers — real company names, placeholder service details and prices.
import type { LogisticsKind, LogisticsProvider, Price } from "@/lib/types";
import { ENQUIRY, price, slugify } from "./helpers";

function provider(name: string, destinationId: string, services: LogisticsKind[], serviceAreas: string[], summary: string, priceFrom?: Price): LogisticsProvider {
  const slug = slugify(name);
  return { kind: "logistics", id: `log-${slug}`, slug, name, destinationId, services, serviceAreas, summary, priceFrom, contact: {}, booking: ENQUIRY, source: "public-info", verified: false };
}

const ALL = ["livingstone", "lusaka", "south-luangwa", "lower-zambezi", "kafue", "siavonga", "kasanka", "shiwa", "liuwa", "mongu", "lake-tanganyika", "kasama", "copperbelt", "chipata"];

export const LOGISTICS: LogisticsProvider[] = [
  provider("Proflight Zambia", "lusaka", ["airline"], ["lusaka", "livingstone", "south-luangwa", "lower-zambezi", "copperbelt", "kasama", "lake-tanganyika"], "Zambia's main domestic airline, flying from Lusaka to safari and provincial airports.", price(2800, "ZMW", "per seat", "One-way, indicative")),
  provider("Zambia Airways", "lusaka", ["airline"], ["lusaka", "livingstone", "copperbelt"], "National carrier with domestic and regional routes.", price(2500, "ZMW", "per seat", "One-way, indicative")),
  provider("Royal Air Charters", "lusaka", ["charter-flight"], ["lusaka", "lower-zambezi", "south-luangwa", "kafue", "liuwa", "livingstone"], "Light-aircraft charters to bush airstrips across Zambia.", price(1800, "USD", "per trip", "Aircraft, indicative")),
  provider("Mazhandu Family Bus Services", "lusaka", ["bus"], ["lusaka", "livingstone", "copperbelt", "chipata", "kasama", "mongu"], "Major intercity coach company with routes from Lusaka.", price(400, "ZMW", "per seat", "Lusaka–Livingstone, indicative")),
  provider("Power Tools Bus Services", "lusaka", ["bus"], ["lusaka", "livingstone", "copperbelt"], "Intercity coaches on the main tar routes.", price(380, "ZMW", "per seat", "Indicative")),
  provider("Voyagers Zambia", "lusaka", ["car-hire", "transfer"], ["lusaka", "livingstone", "copperbelt"], "Car hire and transfers, with branches at major airports.", price(1200, "ZMW", "per day", "Sedan, indicative")),
  provider("Avis Zambia", "lusaka", ["car-hire"], ["lusaka", "livingstone", "copperbelt"], "International car rental brand with airport desks.", price(65, "USD", "per day", "Indicative")),
  provider("Hemingways Zambia", "livingstone", ["4x4-hire"], ["livingstone", "lusaka"], "Fully equipped 4x4 camping vehicles for self-drive safaris.", price(180, "USD", "per day", "Equipped 4x4, indicative")),
  provider("Livingstone Airport Transfers (demo)", "livingstone", ["transfer"], ["livingstone"], "PLACEHOLDER — shows how airport and border transfer providers would appear.", price(350, "ZMW", "per trip", "Airport–town, indicative")),
  provider("Mfuwe Shuttle (demo)", "south-luangwa", ["transfer"], ["south-luangwa", "chipata"], "PLACEHOLDER — road transfers between Chipata, Mfuwe airport and the lodges.", price(1500, "ZMW", "per trip", "Indicative")),
  provider("Zambezi Boat Transfers (demo)", "lower-zambezi", ["boat", "transfer"], ["lower-zambezi"], "PLACEHOLDER — boat transfers from Chirundu to river lodges.", price(2000, "ZMW", "per trip", "Indicative")),
  provider("Tour Zambia Concierge (demo)", "lusaka", ["transfer", "car-hire"], ALL, "PLACEHOLDER — a nationwide desk that sends requests on to local partners."),
];
