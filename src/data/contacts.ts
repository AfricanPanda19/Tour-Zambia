// Important contacts for travellers. Numbers were taken from the published
// sources linked below (checked December 2026). They have NOT been test-called:
// re-check them before launch and from time to time.
export interface ImportantContact {
  name: string;
  /** Number as shown to the user. */
  number: string;
  /** Digits to dial (local or international format). */
  dial: string;
  note?: string;
  sourceUrl: string;
}
export interface ContactGroup { title: string; note?: string; contacts: ImportantContact[] }

const POLICE = "https://zambiapolice.gov.zm/contact-us/";
const RTSA = "https://www.rtsa.org.zm/rtsa/contact/";

export const CONTACT_GROUPS: ContactGroup[] = [
  {
    title: "Emergency",
    note: "Short codes may not connect from every network or area. Also save the number of your lodge and of the nearest police station.",
    contacts: [
      { name: "Police", number: "991", dial: "991", sourceUrl: POLICE },
      { name: "Ambulance", number: "992", dial: "992", note: "Ambulance services are limited, especially outside towns.", sourceUrl: POLICE },
      { name: "Fire brigade", number: "993", dial: "993", sourceUrl: POLICE },
      { name: "Specialty Emergency Services (private)", number: "737", dial: "737", note: "Private medical rescue and evacuation. Ask about charges and cover.", sourceUrl: "https://travel.state.gov/en/international-travel/travel-advisories/zambia.html" },
    ],
  },
  {
    title: "On the road",
    contacts: [
      { name: "Road Transport and Safety Agency (emergency)", number: "983", dial: "983", note: "Toll-free. Road safety emergencies, not an ambulance.", sourceUrl: RTSA },
      { name: "RTSA hotline", number: "0955 983 983", dial: "+260955983983", sourceUrl: RTSA },
      { name: "RTSA office", number: "0211 228 798", dial: "+260211228798", note: "Monday to Friday, 08:00–17:00.", sourceUrl: RTSA },
    ],
  },
  {
    title: "Tourism and immigration",
    contacts: [
      { name: "Zambia Tourism Agency", number: "+260 211 229087", dial: "+260211229087", note: "Kabelenga Road, Lusaka.", sourceUrl: "https://www.zambia.travel/contact.html" },
      { name: "Department of Immigration (contact centre)", number: "+260 211 428800", dial: "+260211428800", note: "Visas, permits and border questions.", sourceUrl: "https://www.zambiaimmigration.gov.zm/contacts/" },
    ],
  },
];
