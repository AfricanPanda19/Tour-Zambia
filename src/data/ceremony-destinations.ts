// The best-known traditional ceremonies, as full destination pages.
// Months, chiefs and districts come from the Ministry of Tourism calendar.
// Kuomboka and Umutomboko are paraphrased from zambiatourism.com articles; the
// others are short general descriptions to be checked with each royal
// establishment before launch. Dates change every year, so always confirm.
import type { Destination } from "@/lib/types";
import { CEREMONY_SOURCE } from "./ceremonies";

const warm: [string, string] = ["#b85c1f", "#e08e4f"];
const royal: [string, string] = ["#6b2f8a", "#a865c9"];
const earth: [string, string] = ["#8a5a1f", "#d29a4a"];
const confirm = "Dates change every year. Confirm with the Ministry of Tourism or the chief's palace before you travel.";

export const CEREMONY_DESTINATIONS: Destination[] = [
  {
    id: "kuomboka", slug: "kuomboka-ceremony", name: "Kuomboka Ceremony", province: "Western",
    tagline: "The Litunga's royal barge crosses the flooded plain",
    summary: "Zambia's most famous ceremony, about 300 years old. When the Zambezi floods the Barotse Plain, the Lozi king (the Litunga) leaves Lealui for higher ground at Limulunga on the royal barge Nalikwanda. It carries a great carved elephant and is paddled by 80 to 100 rowers in scarlet berets, while the royal Maoma drums sound. The queen follows on the Nalwange barge. The crossing takes six to eight hours and draws huge crowds. The return journey, Kufuluhela, happens around August.",
    categories: ["ceremonies-culture", "lakes-rivers"], significance: "major",
    highlights: ["Nalikwanda royal barge and 80–100 paddlers", "Maoma royal drums", "Arrival at Limulunga", "Combine with Liuwa Plain"],
    facts: [
      { label: "People", value: "Lozi" }, { label: "Led by", value: "The Litunga" },
      { label: "Usual month", value: "March or April (set by the flood and the moon)" }, { label: "Route", value: "Lealui to Limulunga, near Mongu" },
    ],
    access: "Stay in Mongu and watch from the Limulunga harbour or the floodplain edge. Accommodation fills months ahead. Visitors are welcome if they respect the ceremony's rules.",
    bestMonths: [3, 4], rainySeason: "open", rainyNote: confirm,
    nodeId: "mongu", coordinates: { lat: -15.2, lng: 23.15 }, gradient: royal, icon: "👑",
    nearby: ["mongu", "liuwa", "zambezi-river"], sourceUrl: "https://www.zambiatourism.com/date-set-for-2026-kuomboka-ceremony/", locationApprox: true,
  },
  {
    id: "ncwala", slug: "ncwala-ceremony", name: "Ncwala Ceremony", province: "Eastern",
    tagline: "The Ngoni first-fruits festival near Chipata",
    summary: "Each February the Ngoni people gather at Mutenguleni, near Chipata, where Paramount Chief Mpezeni tastes the first fruits of the harvest. The ceremony gives thanks for the season and remembers the Ngoni migration from southern Africa. Warriors in leopard skins perform powerful dances.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Ngoni warrior dances", "First-fruits ritual", "Paramount Chief Mpezeni", "Stop on the way to South Luangwa"],
    facts: [{ label: "People", value: "Ngoni" }, { label: "Led by", value: "Paramount Chief Mpezeni" }, { label: "Usual month", value: "February" }, { label: "Where", value: "Mutenguleni, Chipata district" }],
    access: "Mutenguleni is a short drive from Chipata on the Great East Road.",
    bestMonths: [2], rainySeason: "open", rainyNote: confirm,
    nodeId: "chipata", coordinates: { lat: -13.55, lng: 32.55 }, gradient: warm, icon: "🛡️",
    nearby: ["chipata", "south-luangwa"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
  {
    id: "mutomboko", slug: "mutomboko-ceremony", name: "Umutomboko Ceremony", province: "Luapula",
    tagline: "The Lunda victory dance of Mwata Kazembe",
    summary: "A two-day ceremony at Mwansabombwe, the Lunda royal capital founded in 1890. It celebrates the Lunda and Luba people's arrival from the Congo. On the first day, Mwata Kazembe performs rituals at sacred sites and receives gifts. On the second, he is carried to the arena in a zebra-skin muselo. There he dances the Mutomboko with sword and axe, pointing to every direction to show that only God and death can defeat him.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Mwata Kazembe's victory dance", "Royal rituals and gifts", "Lunda and Luba feasts", "Combine with Ntumbachushi Falls and Lake Mweru"],
    facts: [{ label: "People", value: "Lunda" }, { label: "Led by", value: "Mwata Kazembe" }, { label: "Usual month", value: "July" }, { label: "Where", value: "Mwansabombwe, between Mwense and Lake Mweru" }],
    access: "Mwansabombwe is on the Mansa–Nchelenge road, a short drive west of Kawambwa and close to Ntumbachushi Falls.",
    bestMonths: [7], rainySeason: "open", rainyNote: confirm,
    nodeId: "kawambwa", coordinates: { lat: -9.82, lng: 28.75 }, gradient: royal, icon: "⚔️",
    nearby: ["ntumbachushi-falls", "lake-mweru", "lusenga-plains"], sourceUrl: "https://www.zambiatourism.com/umutomboko-ceremony-2013/", locationApprox: true,
  },
  {
    id: "kulamba", slug: "kulamba-ceremony", name: "Kulamba Ceremony", province: "Eastern",
    tagline: "Chewa from three countries honour Kalonga Gawa Undi",
    summary: "Chewa people from Zambia, Malawi and Mozambique gather at Mkaika, near Katete, to pay homage to Paramount Chief Kalonga Gawa Undi. Chiefs report on their areas and bring gifts. The masked Nyau dancers of the Gule Wamkulu perform, which makes this one of Zambia's most striking ceremonies.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Gule Wamkulu masked dancers", "Homage to Kalonga Gawa Undi", "Chewa from Zambia, Malawi and Mozambique"],
    facts: [{ label: "People", value: "Chewa" }, { label: "Led by", value: "Paramount Chief Kalonga Gawa Undi" }, { label: "Usual month", value: "August" }, { label: "Where", value: "Mkaika, Katete district" }],
    access: "Katete is on the Great East Road between Petauke and Chipata. Mkaika is just outside town.",
    bestMonths: [8], rainySeason: "open", rainyNote: confirm,
    nodeId: "katete", coordinates: { lat: -14.05, lng: 32.03 }, gradient: earth, icon: "🎭",
    nearby: ["chipata", "south-luangwa"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
  {
    id: "likumbi-lya-mize", slug: "likumbi-lya-mize-ceremony", name: "Likumbi Lya Mize", province: "North-Western",
    tagline: "Makishi masquerades of the Luvale",
    summary: "The Luvale people's main ceremony, held at Mize near Zambezi town. Makishi masked dancers, part of a masquerade tradition that UNESCO recognises as intangible cultural heritage, perform alongside crafts, music and the celebration of young men returning from initiation.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Makishi masquerade dancers", "Luvale crafts and music", "The far north-west near the Zambezi's upper reaches"],
    facts: [{ label: "People", value: "Luvale" }, { label: "Led by", value: "Senior Chief Ndungu" }, { label: "Usual month", value: "August" }, { label: "Where", value: "Mize, Zambezi district" }],
    access: "Zambezi town is on the tar road west of Kabompo. Mize is close to town. It's a long drive, so fill up with fuel in Solwezi and Kabompo.",
    bestMonths: [8], rainySeason: "open", rainyNote: confirm,
    nodeId: "zambezi-town", coordinates: { lat: -13.53, lng: 23.12 }, gradient: warm, icon: "🎭",
    nearby: ["west-lunga", "zambezi-river"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
  {
    id: "kazanga", slug: "kazanga-ceremony", name: "Kazanga Ceremony", province: "Western",
    tagline: "The Nkoya harvest festival near Kaoma",
    summary: "One of Zambia's oldest ceremonies. The Nkoya people, led by Chiefs Mutondo and Kahare, give thanks for the harvest with royal music, drumming and dances near Kaoma.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Nkoya royal music and drumming", "Harvest thanksgiving", "Easy stop between Kafue and Mongu"],
    facts: [{ label: "People", value: "Nkoya" }, { label: "Led by", value: "Chiefs Mutondo and Kahare" }, { label: "Usual month", value: "July" }, { label: "Where", value: "Kaoma district" }],
    access: "Kaoma is on the tar M9 between Kafue National Park and Mongu.",
    bestMonths: [7], rainySeason: "open", rainyNote: confirm,
    nodeId: "kaoma", coordinates: { lat: -14.8, lng: 24.8 }, gradient: earth, icon: "🥁",
    nearby: ["kafue", "mongu"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
  {
    id: "ukusefya-pa-ngwena", slug: "ukusefya-pa-ngwena-ceremony", name: "Ukusefya Pa Ng'wena", province: "Northern",
    tagline: "The Bemba ceremony of Chitimukulu",
    summary: "The Bemba people's main ceremony, at Mungwi near Kasama, led by Paramount Chief Chitimukulu. It remembers the Bemba's journey from the Congo and the founding of their kingdom. Ng'wena means crocodile, the Bemba royal emblem.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Paramount Chief Chitimukulu", "Bemba royal history", "Combine with Kasama's rock art and waterfalls"],
    facts: [{ label: "People", value: "Bemba" }, { label: "Led by", value: "Paramount Chief Chitimukulu" }, { label: "Usual month", value: "August" }, { label: "Where", value: "Mungwi district, near Kasama" }],
    access: "Mungwi is a short drive east of Kasama.",
    bestMonths: [8], rainySeason: "open", rainyNote: confirm,
    nodeId: "kasama", coordinates: { lat: -10.17, lng: 31.37 }, gradient: royal, icon: "🐊",
    nearby: ["kasama", "chishimba-falls"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
  {
    id: "lwiindi-gonde", slug: "lwiindi-gonde-ceremony", name: "Lwiindi Gonde Ceremony", province: "Southern",
    tagline: "The Tonga rain and thanksgiving ceremony near Monze",
    summary: "The Tonga people of Chief Monze gather at the Gonde shrine near Monze to give thanks for the harvest and pray for good rains, with music and dancing. Easy to reach from the Lusaka–Livingstone road.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Tonga music and dance", "Gonde rain shrine", "Easy detour on the main road south", "Combine with Lochinvar"],
    facts: [{ label: "People", value: "Tonga" }, { label: "Led by", value: "Chief Monze" }, { label: "Usual month", value: "July" }, { label: "Where", value: "Monze district" }],
    access: "Monze is on the tar road between Lusaka and Livingstone. Ask locally for directions to the Gonde site.",
    bestMonths: [7], rainySeason: "open", rainyNote: confirm,
    nodeId: "monze", coordinates: { lat: -16.3, lng: 27.5 }, gradient: earth, icon: "🌧️",
    nearby: ["lochinvar", "choma"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
  {
    id: "bene-mukuni", slug: "bene-mukuni-ceremony", name: "Bene Mukuni Ceremony", province: "Southern",
    tagline: "The Leya people of Chief Mukuni, by Victoria Falls",
    summary: "The Toka Leya people of Chief Mukuni, the traditional custodians of the land around Victoria Falls, hold their ceremony near Mukuni village, a short drive from Livingstone. The village also welcomes visitors all year for cultural tours.",
    categories: ["ceremonies-culture"], significance: "major",
    highlights: ["Toka Leya traditions", "Mukuni village cultural visits", "Close to Victoria Falls"],
    facts: [{ label: "People", value: "Toka Leya" }, { label: "Led by", value: "Chief Mukuni" }, { label: "Usual month", value: "July" }, { label: "Where", value: "Mukuni village, Kazungula district" }],
    access: "Mukuni village is about 20 km from Livingstone, off the road to Victoria Falls.",
    bestMonths: [7], rainySeason: "open", rainyNote: confirm,
    nodeId: "livingstone", coordinates: { lat: -17.97, lng: 25.97 }, gradient: warm, icon: "🥁",
    nearby: ["livingstone", "victoria-falls"], sourceUrl: CEREMONY_SOURCE, locationApprox: true,
  },
];
