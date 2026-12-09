// Seed tour operators and tours — real operator names, placeholder products and prices.
import type { Operator, Price, Tour, TourCategory } from "@/lib/types";
import { ENQUIRY, price, slugify } from "./helpers";

function operator(name: string, destinationId: string, categories: TourCategory[], summary: string): Operator {
  const slug = slugify(name);
  return { kind: "operator", id: `op-${slug}`, slug, name, destinationId, categories, summary, contact: {}, booking: ENQUIRY, source: "public-info", verified: false };
}

export const OPERATORS: Operator[] = [
  operator("Safari Par Excellence", "livingstone", ["adventure", "water"], "Long-running Livingstone operator: rafting, gorge activities and river cruises."),
  operator("Bundu Adventures", "livingstone", ["adventure", "water"], "Specialists in Zambezi white-water rafting and riverboarding."),
  operator("Livingstone's Adventure", "livingstone", ["adventure", "scenic-flight", "water"], "Helicopter flights, cruises and an activity booking desk in Livingstone."),
  operator("Batoka Sky", "livingstone", ["scenic-flight"], "Microlight and helicopter 'Flights of Angels' over Victoria Falls."),
  operator("Norman Carr Safaris", "south-luangwa", ["safari", "walking"], "Pioneers of the walking safari in South Luangwa."),
  operator("Robin Pope Safaris", "south-luangwa", ["safari", "walking"], "Luangwa safari camps and mobile walking safaris."),
  operator("Shenton Safaris", "south-luangwa", ["safari", "walking", "birding"], "Owner-run camps known for photographic hides."),
  operator("Time + Tide", "liuwa", ["safari", "walking"], "Camps in Liuwa Plain, Lower Zambezi and South Luangwa."),
  operator("Kasanka Trust", "kasanka", ["birding", "walking", "safari"], "Non-profit that manages conservation and visits in Kasanka."),
  operator("Lilayi Elephant Nursery", "lusaka", ["cultural", "safari"], "Elephant orphanage near Lusaka — public viewing of the feeding."),
  operator("Lusaka City Tours (demo)", "lusaka", ["city", "cultural"], "PLACEHOLDER operator to show how local city-tour providers would appear."),
  operator("Kariba Houseboats (demo)", "siavonga", ["water", "fishing"], "PLACEHOLDER operator for Lake Kariba houseboat and fishing trips."),
  operator("Kafue River Safaris (demo)", "kafue", ["safari", "water"], "PLACEHOLDER operator for Kafue boat and game-drive trips."),
  operator("Zambezi Canoe Co. (demo)", "lower-zambezi", ["water", "fishing", "safari"], "PLACEHOLDER operator for Lower Zambezi canoeing and tiger fishing."),
];

function tour(
  name: string, operatorName: string, destinationId: string, category: TourCategory, duration: string, p: Price, summary: string, seasonalMonths?: number[],
): Tour {
  const slug = slugify(name);
  return {
    id: `tour-${slug}`, slug, name, operatorId: `op-${slugify(operatorName)}`, destinationId, category, duration, price: p, summary, seasonalMonths,
    booking: ENQUIRY, source: "placeholder", verified: false,
  };
}

const pp = "per person" as const;

export const TOURS: Tour[] = [
  tour("Full-day Batoka Gorge rafting", "Bundu Adventures", "livingstone", "adventure", "Full day", price(160, "USD", pp), "Grade 4–5 rapids below the Falls, with lunch. Low-water season gives the full run.", [7, 8, 9, 10, 11, 12, 1]),
  tour("Zambezi sunset cruise", "Safari Par Excellence", "livingstone", "water", "2.5 hours", price(85, "USD", pp), "Drinks and snacks on the upper Zambezi as the sun goes down."),
  tour("Flight of Angels microlight", "Batoka Sky", "livingstone", "scenic-flight", "15 minutes", price(200, "USD", pp), "Open-air microlight flight over Victoria Falls."),
  tour("Helicopter flight over the Falls", "Livingstone's Adventure", "livingstone", "scenic-flight", "15 minutes", price(195, "USD", pp), "Doors-closed helicopter flight over the Falls and gorges."),
  tour("Victoria Falls guided tour (local rate)", "Livingstone's Adventure", "livingstone", "cultural", "2 hours", price(450, "ZMW", pp, "Indicative resident rate"), "Guided walk through the rainforest trail with history of Mosi-oa-Tunya."),
  tour("Morning walking safari", "Norman Carr Safaris", "south-luangwa", "walking", "4 hours", price(90, "USD", pp), "Walk with an armed scout and an expert guide."),
  tour("Leopard night drive", "Robin Pope Safaris", "south-luangwa", "safari", "3 hours", price(70, "USD", pp), "Spotlight drive looking for leopard, genet and hyena."),
  tour("Photographic hide session", "Shenton Safaris", "south-luangwa", "birding", "Half day", price(120, "USD", pp), "Close-up wildlife photography from a ground-level hide.", [8, 9, 10]),
  tour("Wildebeest migration safari", "Time + Tide", "liuwa", "safari", "3 nights", price(2400, "USD", pp), "Follow the herds and hyena clans across the plains.", [10, 11]),
  tour("Bat migration evening", "Kasanka Trust", "kasanka", "birding", "Evening", price(600, "ZMW", pp, "Indicative"), "Watch millions of fruit bats leave the roost at dusk.", [10, 11, 12]),
  tour("Elephant feeding visit", "Lilayi Elephant Nursery", "lusaka", "cultural", "1.5 hours", price(150, "ZMW", pp, "Indicative"), "See orphaned elephants being fed and learn about their rescue."),
  tour("Lusaka markets & food walk", "Lusaka City Tours (demo)", "lusaka", "city", "Half day", price(550, "ZMW", pp), "Soweto Market, nshima lunch and the Sunday craft market."),
  tour("Kariba houseboat weekend", "Kariba Houseboats (demo)", "siavonga", "water", "2 nights", price(4500, "ZMW", pp), "Cruise, fish and swim from your floating base."),
  tour("Kafue River boat safari", "Kafue River Safaris (demo)", "kafue", "water", "3 hours", price(900, "ZMW", pp), "Hippos, crocodiles and fish eagles from the water."),
  tour("Lower Zambezi half-day canoe", "Zambezi Canoe Co. (demo)", "lower-zambezi", "water", "Half day", price(1800, "ZMW", pp), "Paddle quiet channels past elephants and buffalo.", [4, 5, 6, 7, 8, 9, 10, 11]),
  tour("Tiger fishing day", "Zambezi Canoe Co. (demo)", "lower-zambezi", "fishing", "Full day", price(3200, "ZMW", pp), "Catch-and-release tiger fishing with an experienced skipper.", [5, 6, 7, 8, 9, 10, 11]),
];
