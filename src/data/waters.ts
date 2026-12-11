// Lakes, rivers and conservation areas from zambiatourism.com/destinations.
// Paraphrased from the source pages, with links back. A river runs across the
// country, so its map pin marks a popular access point, not the whole river.
import type { Destination } from "@/lib/types";

const SRC = "https://www.zambiatourism.com/destinations/";
const water: [string, string] = ["#1565a8", "#4d9de0"];
const teal: [string, string] = ["#0f5c6e", "#3aa0b3"];

export const WATERS: Destination[] = [
  {
    id: "bangweulu", slug: "bangweulu", name: "Lake Bangweulu & the Bangweulu Wetlands", province: "Luapula",
    tagline: "Where the water meets the sky",
    summary: "Bangweulu means 'where the water meets the sky'. The lake and its huge swamps sit in a shallow basin fed by 17 rivers and drained only by the Luapula. Each wet season the floods spread up to 45 km across the plains. The wetlands are famous for shoebills and for black lechwe in their thousands. Samfya, a fishing town on the lakeshore, has fuel and supplies.",
    categories: ["lakes-rivers"],
    highlights: ["Shoebill viewing (best Mar–Jul)", "Black lechwe herds", "Samfya beaches", "83 fish species: bream, tigerfish, catfish", "Canoe trips in the swamps"],
    facts: [
      { label: "Catchment", value: "About 190,000 km², fed by 17 rivers" }, { label: "Drained by", value: "The Luapula River" },
      { label: "Flood season", value: "Nov–Mar; the floodline moves up to 45 km" }, { label: "Lakeside town", value: "Samfya: fuel, clinic, post office" },
    ],
    access: "Samfya is on the tar road between Serenje and Mansa. The swamp camps further east need a 4x4, a boat, or a charter flight.",
    bestMonths: [3, 4, 5, 6, 7, 8, 9], rainySeason: "limited", rainyNote: "Swamp roads flood from about December; Samfya remains reachable on tar.",
    nodeId: "samfya", coordinates: { lat: -11.2, lng: 29.75 }, gradient: teal, icon: "🪶",
    nearby: ["isangano", "kasanka", "lavushi-manda", "mumbuluma-falls"], sourceUrl: `${SRC}lakes/bangweulu/`, locationApprox: true,
  },
  {
    id: "lake-kariba", slug: "lake-kariba", name: "Lake Kariba", province: "Southern",
    tagline: "Zambia's inland riviera",
    summary: "At 226 km long and up to 40 km wide, Kariba is the world's largest man-made lake by volume. It feels more like a sea than a dam. Houseboats, fishing (allowed all year), water sports, island wildlife and huge sunsets are the main draws. On the Zambian side, Siavonga is the best-developed base, and Sinazongwe is quieter.",
    categories: ["lakes-rivers"],
    highlights: ["Houseboat cruises", "Year-round fishing: tigerfish and bream", "Chete Island wildlife", "Kariba Dam wall", "Sunsets over the water"],
    facts: [
      { label: "Length", value: "226 km" }, { label: "Width", value: "Up to 40 km" },
      { label: "Record", value: "World's largest reservoir by volume" }, { label: "Zambian towns", value: "Siavonga, Sinazongwe" },
    ],
    access: "Siavonga is about 2.5 hours from Lusaka on good tar. Turn off the Chirundu road after the Kafue escarpment. Sinazongwe is reached from Choma via Batoka and Maamba.",
    bestMonths: [4, 5, 6, 7, 8, 9], rainySeason: "open", rainyNote: "Hot in Oct–Feb, but the lake is open all year.",
    nodeId: "siavonga", coordinates: { lat: -16.75, lng: 28.2 }, gradient: water, icon: "⛵",
    nearby: ["siavonga", "lower-zambezi", "zambezi-river"], sourceUrl: `${SRC}lakes/lake-kariba/`, locationApprox: true,
  },
  {
    id: "lake-mweru", slug: "lake-mweru", name: "Lake Mweru", province: "Luapula",
    tagline: "A lively fishing lake on the Congo border",
    summary: "A large, fertile lake on the far north-west border, shared with the DRC. The Luapula River flows in from the south, and the Kalungwishi flows in from the east. Fishing villages and trading towns line the shore. It is off the usual tourist route, but you can pair it with the Luapula waterfalls on the way.",
    categories: ["lakes-rivers"],
    highlights: ["Lakeshore fishing villages", "Luapula and Kalungwishi river deltas", "Luapula waterfalls en route", "Sunsets over the DRC shore"],
    facts: [
      { label: "Shared with", value: "Democratic Republic of Congo" }, { label: "Water temperature", value: "21–29 °C" },
      { label: "Main town", value: "Nchelenge" },
    ],
    access: "Take the tar road north from Mansa via Kawambwa to Nchelenge. The road continues north-east towards Lake Tanganyika.",
    bestMonths: [5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "nchelenge", coordinates: { lat: -9.1, lng: 28.75 }, gradient: water, icon: "🛶",
    nearby: ["ntumbachushi-falls", "lusenga-plains", "mweru-wantipa"], sourceUrl: `${SRC}lakes/lake-mweru/`, locationApprox: true,
  },
  {
    id: "zambezi-river", slug: "zambezi-river", name: "Zambezi River", province: "Southern",
    tagline: "Africa's great east-flowing river",
    summary: "The Zambezi is Africa's fourth-longest river. It rises in North-Western Zambia, crosses the Barotse floodplain, pours over Victoria Falls and runs through the Batoka Gorge. It then forms about 500 km of the border with Zimbabwe, past Lake Kariba and the Lower Zambezi wilderness. Rafting, river cruises, canoe safaris and tigerfish angling are all possible along its length.",
    categories: ["lakes-rivers"],
    highlights: ["White-water rafting in the Batoka Gorge", "Upper Zambezi sunset cruises", "Canoe safaris in the Lower Zambezi", "Tigerfish angling", "Barotse floodplain"],
    facts: [
      { label: "Rank", value: "Africa's 4th-longest river" }, { label: "Zambia–Zimbabwe border", value: "About 500 km" },
      { label: "Waterfalls", value: "Victoria, Ngonye, Chavuma" },
    ],
    access: "Most visitors join the river at Livingstone, in the Lower Zambezi (via Chirundu), at Siavonga on Lake Kariba, or at Mongu and Senanga in the west.",
    bestMonths: [5, 6, 7, 8, 9, 10, 11], rainySeason: "limited", rainyNote: "Rafting depends on water levels; the high-water season (about Feb–Jun) limits the rapids.",
    nodeId: "livingstone", coordinates: { lat: -17.85, lng: 25.7 }, gradient: water, icon: "🚣",
    nearby: ["victoria-falls", "lower-zambezi", "lake-kariba", "mongu", "ngonye-falls"], sourceUrl: `${SRC}rivers/zambezi/`, locationApprox: true,
  },
  {
    id: "kafue-river", slug: "kafue-river", name: "Kafue River", province: "Central",
    tagline: "Zambia's longest river entirely inside the country",
    summary: "The Kafue rises on the DRC border, runs south through Kafue National Park and Lake Itezhi-Tezhi, then turns east across the Kafue Flats and through the Kafue Gorge to join the Zambezi. Hippo, crocodile and huge numbers of birds live along it. It also supplies irrigation and hydropower.",
    categories: ["lakes-rivers"],
    highlights: ["Boat trips in Kafue National Park", "Lake Itezhi-Tezhi", "Kafue Flats wetlands", "Bee-eater colonies on sandy banks"],
    facts: [
      { label: "Course", value: "Over 1,500 km (source page)" }, { label: "Joins", value: "The Zambezi near Chirundu" },
      { label: "Dam lake", value: "Itezhi-Tezhi, 370 km²" },
    ],
    access: "The river crosses the Lusaka–Livingstone road at Kafue town, and the M9 at Hook Bridge in Kafue National Park.",
    bestMonths: [5, 6, 7, 8, 9, 10], rainySeason: "open",
    nodeId: "kafue-town", coordinates: { lat: -15.78, lng: 28.18 }, gradient: teal, icon: "🛶",
    nearby: ["kafue", "blue-lagoon", "lochinvar"], sourceUrl: `${SRC}rivers/kafue/`, locationApprox: true,
  },
  {
    id: "luangwa-river", slug: "luangwa-river", name: "Luangwa River & Valley", province: "Eastern",
    tagline: "The wild heart of the 'real Africa'",
    summary: "The Luangwa Valley is the southern end of the Great Rift Valley, about 700 km long and 100 km wide, between the Muchinga escarpment and the eastern escarpment. The river winds along the valley floor, and its loops form ox-bow lagoons that attract huge concentrations of wildlife. Three national parks line its banks: North Luangwa, South Luangwa and Luambe.",
    categories: ["lakes-rivers"],
    highlights: ["Ox-bow lagoons full of hippos", "Walking safaris", "Leopard country", "Muchinga escarpment scenery"],
    facts: [
      { label: "Valley length", value: "About 700 km" }, { label: "Average width", value: "About 100 km" },
      { label: "Parks", value: "South Luangwa, North Luangwa, Luambe" },
    ],
    access: "The main hub is Mfuwe, by tar from Chipata or by air from Lusaka. The Great East Road also crosses the river at Luangwa Bridge.",
    bestMonths: [5, 6, 7, 8, 9, 10], rainySeason: "limited",
    nodeId: "mfuwe", coordinates: { lat: -13.1, lng: 31.76 }, gradient: ["#8a5a1f", "#d29a4a"], icon: "🦛",
    nearby: ["south-luangwa", "north-luangwa", "luambe"], sourceUrl: `${SRC}rivers/luangwa/`, locationApprox: true,
  },
  {
    id: "simalaha", slug: "simalaha-community-conservancy", name: "Simalaha Community Conservancy", province: "Southern",
    tagline: "Where wildlife and people come together",
    summary: "The Sesheke and Sekhute chiefdoms run this conservancy with Peace Parks Foundation. It lies on the Zambezi–Chobe floodplain, within the KAZA transfrontier area. Wildebeest, zebra, red lechwe, giraffe, buffalo, eland and sable have been reintroduced, and elephants are using their old routes again. Visitors can explore on horseback.",
    categories: ["lakes-rivers", "ceremonies-culture"],
    highlights: ["Horse safaris", "Reintroduced plains game", "Community-led conservation", "Part of the KAZA transfrontier area"],
    facts: [
      { label: "Area", value: "180,000 ha (40,000 ha wildlife sanctuary)" }, { label: "Founded", value: "2012" },
      { label: "Partner", value: "Peace Parks Foundation" },
    ],
    access: "Between Kazungula and Sesheke on the tar road west of Livingstone. Contact the conservancy for directions to the sanctuary.",
    bestMonths: [5, 6, 7, 8, 9], rainySeason: "limited", rainyNote: "Summer storms run from Nov to Apr; May–Sep is cool and dry.",
    nodeId: "kazungula", coordinates: { lat: -17.5243, lng: 24.96 }, gradient: ["#a8862a", "#e2c25e"], icon: "🐎",
    nearby: ["livingstone", "sioma-ngwezi", "zambezi-river"], sourceUrl: `${SRC}simalaha-community-conservancy/`,
  },
];
