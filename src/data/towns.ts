// Towns from zambiatourism.com/towns that the seed data didn't already cover.
// Paraphrased from the source pages, with links back.
import type { Destination } from "@/lib/types";

const SRC = "https://www.zambiatourism.com/towns/";
const copper: [string, string] = ["#b85c1f", "#e08e4f"];
const town: [string, string] = ["#f07c12", "#f7a94b"];

export const TOWNS: Destination[] = [
  {
    id: "kitwe", slug: "kitwe", name: "Kitwe", province: "Copperbelt",
    tagline: "Hub of the Copperbelt",
    summary: "Zambia's second-largest city, and the industrial and commercial heart of the Copperbelt. Kitwe grew with the copper boom of the 1950s and became a city in 1966. It has good shopping, hotels and the Kitwe Little Theatre.",
    categories: ["cities"],
    highlights: ["Kitwe Little Theatre", "Shopping and hotels", "Base for Chimfunshi and the Copperbelt"],
    facts: [{ label: "City status", value: "1966" }, { label: "Rank", value: "Zambia's second-largest city" }],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "kitwe", coordinates: { lat: -12.7906, lng: 28.2444 }, gradient: copper, icon: "🏙️",
    nearby: ["ndola", "chingola", "copperbelt"], sourceUrl: `${SRC}copperbelt/kitwe/`,
  },
  {
    id: "ndola", slug: "ndola", name: "Ndola", province: "Copperbelt",
    tagline: "Gateway to the Copperbelt",
    summary: "A major commercial centre about 320 km north of Lusaka, and the junction for the whole Copperbelt. The TAZAMA oil pipeline from Dar es Salaam ends here. Every year Ndola hosts the Zambia International Trade Fair.",
    categories: ["cities", "heritage-museums"],
    highlights: ["Zambia International Trade Fair", "Copperbelt Museum", "Dag Hammarskjöld Memorial", "Lake Kashiba day trip"],
    facts: [{ label: "From Lusaka", value: "About 320 km" }],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "ndola", coordinates: { lat: -12.9587, lng: 28.6366 }, gradient: copper, icon: "🏙️",
    nearby: ["kitwe", "copperbelt"], sourceUrl: `${SRC}copperbelt/ndola/`,
  },
  {
    id: "chingola", slug: "chingola", name: "Chingola", province: "Copperbelt",
    tagline: "Green mining town and gateway to Chimfunshi",
    summary: "One of the greenest Copperbelt towns, full of trees and flowers, and home to one of Africa's largest open-cast mines (you can visit with a permit). Golfers love the Nchanga course. Chimfunshi Chimpanzee Sanctuary, which cares for rescued chimps, is nearby.",
    categories: ["cities"],
    highlights: ["Chimfunshi Chimpanzee Sanctuary", "Nchanga open-cast mine (permit)", "Nchanga Golf Course"],
    facts: [{ label: "Founded", value: "1943" }, { label: "Elevation", value: "1,363 m" }],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "chingola", coordinates: { lat: -12.53, lng: 27.85 }, gradient: copper, icon: "🐒",
    nearby: ["kitwe", "solwezi", "copperbelt"], sourceUrl: `${SRC}copperbelt/chingola/`,
  },
  {
    id: "kabwe", slug: "kabwe", name: "Kabwe", province: "Central",
    tagline: "Old Broken Hill, where Zambian politics began",
    summary: "The capital of Central Province, founded as Broken Hill after lead and zinc were found in 1902. It was renamed in 1966. Mulungushi Rock nearby is where the breakaway group that became UNIP met in 1958, so the town is often called the birthplace of Zambian politics.",
    categories: ["cities", "heritage-museums"],
    highlights: ["Mulungushi Rock of Authority", "Mining history", "Stop on the Great North Road"],
    facts: [{ label: "Founded", value: "1902 (as Broken Hill)" }, { label: "Renamed", value: "1966" }],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "kabwe", coordinates: { lat: -14.4469, lng: 28.4464 }, gradient: town, icon: "🏛️",
    nearby: ["lusaka", "kasanka"], sourceUrl: `${SRC}kabwe/`,
  },
  {
    id: "choma", slug: "choma", name: "Choma", province: "Southern",
    tagline: "Tonga heritage on the road south",
    summary: "A market town on the main road and railway, about 285 km from Lusaka and 188 km from Livingstone. The Choma Museum and Crafts Centre shows the beadwork, pottery and other heritage of the Tonga people. The Nkanga River Conservation Area is just outside town.",
    categories: ["cities", "heritage-museums", "ceremonies-culture"],
    highlights: ["Choma Museum and Crafts Centre", "Nkanga River Conservation Area", "Farm stays", "Halfway stop between Lusaka and Livingstone"],
    facts: [{ label: "From Lusaka", value: "About 285 km" }, { label: "From Livingstone", value: "About 188 km" }],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "choma", coordinates: { lat: -16.8065, lng: 26.9531 }, gradient: town, icon: "🏺",
    nearby: ["lochinvar", "lake-kariba", "livingstone"], sourceUrl: `${SRC}choma/`,
  },
  {
    id: "mpika", slug: "mpika", name: "Mpika", province: "Muchinga",
    tagline: "Crossroads of the Great North Road",
    summary: "The junction of the Great North Road and the road to Kasama, between the Muchinga escarpment and the miombo plains. It is a useful overnight stop on the way north, and also a station on the TAZARA railway. Shiwa Ng'andu, the Kapishya hot springs and the Nachikufu rock paintings are nearby.",
    categories: ["cities", "heritage-museums"],
    highlights: ["Shiwa Ng'andu and Kapishya hot springs", "Nachikufu rock paintings", "TAZARA railway stop", "Gateway to North Luangwa"],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "mpika", coordinates: { lat: -11.8343, lng: 31.4529 }, gradient: town, icon: "🚂",
    nearby: ["shiwa", "north-luangwa", "chipoma-falls"], sourceUrl: `${SRC}mpika/`,
  },
  {
    id: "solwezi", slug: "solwezi", name: "Solwezi", province: "North-Western",
    tagline: "Supply stop for the far north-west",
    summary: "The capital of North-Western Province and a copper-mining town, mainly Kaonde, with Lunda and Luvale communities too. Visit the Kifubwa rock shelter with Late Stone Age engravings, then fill up with fuel before you head west or south into Kafue.",
    categories: ["cities", "heritage-museums"],
    highlights: ["Kifubwa Rock Stream Shelter", "Reliable fuel and banks", "Gateway to West Lunga and northern Kafue"],
    bestMonths: [5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "solwezi", coordinates: { lat: -12.1842, lng: 26.4272 }, gradient: town, icon: "⛽",
    nearby: ["west-lunga", "nyambwezi-falls", "chingola"], sourceUrl: `${SRC}solwezi/`,
  },
];
