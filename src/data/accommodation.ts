// Seed listings. Names are real, well-known Zambian properties used to make the
// demo realistic. Prices, descriptions and amenities are INDICATIVE PLACEHOLDERS
// (source: "public-info", verified: false). Contact details are intentionally
// left empty until confirmed by the provider or filled by the scraper.
import type { Accommodation, AccommodationType, Price, Tier } from "@/lib/types";
import { ENQUIRY, price, slugify } from "./helpers";

function stay(
  name: string, destinationId: string, type: AccommodationType, tier: Tier, priceFrom: Price,
  summary: string, amenities: string[],
): Accommodation {
  const slug = slugify(name);
  return {
    kind: "accommodation", id: `acc-${slug}`, slug, name, destinationId, type, tier, priceFrom, summary, amenities,
    contact: {}, booking: ENQUIRY, source: "public-info", verified: false,
  };
}

const ppn = "per person per night" as const;
const pn = "per night" as const;

export const ACCOMMODATION: Accommodation[] = [
  // Livingstone
  stay("Anantara Royal Livingstone Hotel", "livingstone", "hotel", "luxury", price(650, "USD", ppn, "Indicative"), "Colonial-style luxury on the Zambezi, walking distance to the Falls.", ["Pool", "Spa", "Restaurant", "Falls access", "Wi-Fi"]),
  stay("AVANI Victoria Falls Resort", "livingstone", "hotel", "mid", price(280, "USD", pn, "Indicative, room rate"), "Family-friendly resort next to the Falls, with free Falls entry for guests.", ["Pool", "Restaurant", "Falls access", "Wi-Fi", "Family rooms"]),
  stay("Tongabezi Lodge", "livingstone", "lodge", "luxury", price(520, "USD", ppn, "Indicative"), "Riverside cottages and houses upstream of the Falls; trips to Livingstone Island.", ["Riverfront", "Pool", "Boat cruises", "Restaurant"]),
  stay("The David Livingstone Safari Lodge & Spa", "livingstone", "lodge", "luxury", price(380, "USD", ppn, "Indicative"), "Riverfront lodge with a spa and its own sunset cruise boat.", ["Riverfront", "Spa", "Pool", "Boat cruises"]),
  stay("Jollyboys Backpackers", "livingstone", "backpackers", "budget", price(450, "ZMW", ppn, "Dorm, indicative"), "Lively, well-known backpackers in town with dorms, private rooms and an activity desk.", ["Pool", "Bar", "Activity desk", "Wi-Fi", "Kitchen"]),
  stay("Protea Hotel by Marriott Livingstone", "livingstone", "hotel", "mid", price(2600, "ZMW", pn, "Indicative"), "Reliable town hotel close to shops and the airport road.", ["Pool", "Restaurant", "Wi-Fi", "Parking"]),

  // Lusaka
  stay("Taj Pamodzi", "lusaka", "hotel", "luxury", price(260, "USD", pn, "Indicative"), "Established luxury hotel near the city centre.", ["Pool", "Gym", "Restaurant", "Wi-Fi", "Conference"]),
  stay("Radisson Blu Hotel Lusaka", "lusaka", "hotel", "luxury", price(230, "USD", pn, "Indicative"), "Modern business hotel on the Great East Road.", ["Pool", "Gym", "Restaurant", "Wi-Fi"]),
  stay("InterContinental Lusaka", "lusaka", "hotel", "luxury", price(240, "USD", pn, "Indicative"), "Large international hotel close to embassies and government offices.", ["Pool", "Restaurant", "Wi-Fi", "Conference"]),
  stay("Lusaka Backpackers", "lusaka", "backpackers", "budget", price(350, "ZMW", ppn, "Dorm, indicative"), "Central budget option with a pool, bar and travel info.", ["Pool", "Bar", "Wi-Fi"]),
  stay("Protea Hotel by Marriott Lusaka Cairo Road", "lusaka", "hotel", "mid", price(2300, "ZMW", pn, "Indicative"), "Mid-range hotel in the business district.", ["Restaurant", "Wi-Fi", "Parking"]),

  // South Luangwa
  stay("Mfuwe Lodge", "south-luangwa", "lodge", "luxury", price(495, "USD", ppn, "Full board + activities, indicative"), "Famous for the elephants that walk through reception in season.", ["Game drives", "Walking safaris", "Pool", "Full board"]),
  stay("Flatdogs Camp", "south-luangwa", "camp", "mid", price(220, "USD", ppn, "Indicative"), "Popular riverside camp near the Mfuwe gate, with chalets, tented camps and a treehouse.", ["Game drives", "Pool", "Restaurant", "Family friendly"]),
  stay("Croc Valley Camp", "south-luangwa", "campsite", "budget", price(250, "ZMW", ppn, "Camping, indicative"), "Riverside camping and budget chalets near the main gate — good for self-drivers.", ["Camping", "Bar", "Pool", "Game drives"]),
  stay("Marula Lodge", "south-luangwa", "lodge", "budget", price(900, "ZMW", ppn, "Indicative"), "Affordable chalets and camping by the Luangwa River.", ["Camping", "Restaurant", "Game drives"]),

  // Lower Zambezi
  stay("Chiawa Camp", "lower-zambezi", "camp", "luxury", price(1100, "USD", ppn, "All-inclusive, indicative"), "Pioneering luxury camp at the Chiawa confluence; canoeing, fishing and game drives.", ["All-inclusive", "Canoeing", "Fishing", "Game drives"]),
  stay("Royal Zambezi Lodge", "lower-zambezi", "lodge", "luxury", price(650, "USD", ppn, "Indicative"), "Riverside luxury tents near its own airstrip.", ["Pool", "Spa", "Fishing", "Boat cruises"]),
  stay("Kiambi Safaris", "lower-zambezi", "campsite", "budget", price(300, "ZMW", ppn, "Camping, indicative"), "Camping and chalets on the Zambezi — popular with self-drivers and anglers.", ["Camping", "Bar", "Fishing", "Canoeing"]),
  stay("Gwabi River Lodge", "lower-zambezi", "lodge", "mid", price(1200, "ZMW", ppn, "Indicative"), "Lodge near the Kafue–Zambezi confluence, a good base for fishing.", ["Fishing", "Pool", "Camping", "Restaurant"]),

  // Kafue
  stay("Mukambi Safari Lodge", "kafue", "lodge", "mid", price(320, "USD", ppn, "Indicative"), "Easy-access lodge on the Kafue River right off the M9.", ["Riverfront", "Game drives", "Boat cruises", "Pool"]),
  stay("KaingU Safari Lodge", "kafue", "lodge", "mid", price(300, "USD", ppn, "Indicative"), "Small lodge on the Kafue River with walking and canoe trips.", ["Riverfront", "Walking safaris", "Canoeing", "Camping"]),
  stay("Ila Safari Lodge", "kafue", "lodge", "mid", price(350, "USD", ppn, "Indicative"), "Riverside tented lodge in the south of the park.", ["Riverfront", "Game drives", "Pool"]),

  // Siavonga
  stay("Lake Kariba Inns", "siavonga", "hotel", "mid", price(1500, "ZMW", pn, "Indicative"), "Long-standing lakeside hotel with conference facilities.", ["Pool", "Restaurant", "Lake views", "Conference"]),
  stay("Eagles Rest Resort", "siavonga", "self-catering", "budget", price(800, "ZMW", pn, "Indicative"), "Chalets and camping on the lakeshore.", ["Camping", "Lake views", "Bar", "Boat hire"]),

  // Kasanka
  stay("Wasa Lodge", "kasanka", "lodge", "mid", price(1600, "ZMW", ppn, "Indicative"), "Run by the Kasanka Trust, overlooking Lake Wasa.", ["Lake views", "Bat migration trips", "Birding", "Full board"]),

  // Shiwa
  stay("Shiwa Ng'andu Manor House", "shiwa", "guesthouse", "luxury", price(450, "USD", ppn, "Indicative"), "Stay in the historic manor house itself.", ["Historic house", "Horse riding", "Full board"]),
  stay("Kapishya Hot Springs Lodge", "shiwa", "lodge", "budget", price(700, "ZMW", ppn, "Indicative"), "Chalets and camping next to natural hot springs.", ["Hot springs", "Camping", "Restaurant"]),

  // Liuwa
  stay("King Lewanika Lodge", "liuwa", "lodge", "luxury", price(1200, "USD", ppn, "All-inclusive, indicative"), "The only permanent lodge in Liuwa Plain — remote and exclusive.", ["All-inclusive", "Game drives", "Walking safaris"]),
  stay("Liuwa Plain Community Campsites", "liuwa", "campsite", "budget", price(25, "USD", ppn, "Indicative"), "Basic self-sufficient campsites inside the park.", ["Camping", "Self-sufficient"]),

  // Lake Tanganyika
  stay("Ndole Bay Lodge", "lake-tanganyika", "lodge", "mid", price(220, "USD", ppn, "Indicative"), "Beach lodge on Lake Tanganyika near Nsumbu National Park.", ["Beach", "Snorkelling", "Fishing", "Restaurant"]),

  // Chipata
  stay("Mama Rula's", "chipata", "guesthouse", "budget", price(500, "ZMW", pn, "Indicative"), "Friendly overnight stop on the way to Luangwa, with camping.", ["Camping", "Bar", "Restaurant"]),
];
