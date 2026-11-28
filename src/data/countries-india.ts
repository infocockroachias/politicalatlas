import type { Entity } from "./types";

// The flagship country entry, authored with the atlas's deepest treatment:
// a long constitutional narrative, attested facts, seven dated snapshots for
// the "view at a past year" time travel, and a wide relation web.

export const countriesIndia: Entity[] = [
  {
    id: "india",
    kind: "country",
    name: "India",
    status: "verified",
    lead:
      "India, formally the Republic of India, is a [[federal-republic]] in South Asia and the world's most populous state, organised since 1950 as a parliamentary [[parliamentary-system]] with a bicameral legislature, an elected ceremonial president and a [[first-past-the-post]] electoral map of single-member constituencies. Independence from British rule on 15 August 1947 followed a long campaign led by the [[indian-independence|independence movement]] and produced two years of dominion government before the constitution — drafted over nearly three years by a Constituent Assembly whose drafting committee was chaired by [[br-ambedkar]] — came into force on 26 January 1950, founding a republic with [[universal-suffrage|universal adult franchise]] exercised from its first general election of 1951–52. The republic's subsequent constitutional record runs through the linguistic reorganisation of states in 1956, the [[indian-emergency|Emergency]] of 1975–77 whose lessons were written into the constitution's own amendment history, the market-reform and coalition era from 1991, and the reaffirmation of single-party majorities after 2014. It is the atlas's largest federal democracy and the reference case for how [[universal-suffrage|universal franchise]], [[federalism]] and [[judicial-review|judicial review]] operate at continental scale.",
    facts: [
      { label: "Founding Year", value: "1947", attestation: "well-attested", note: "Independence from British rule, the conventional founding date and the national day. The republican constitutional government independence promised took over two years to arrive, reaching practice on 26 January 1950. This entry keeps the conventional 1947 date and narrates the gap, as it does for the United States." },
      { label: "Capital", value: "New Delhi", attestation: "well-attested", note: "New Delhi has housed the union government since 1912, when the imperial capital moved from Calcutta; it continued as capital of the republic in 1950." },
      { label: "Head of State", value: "President", attestation: "well-attested", note: "An elected ceremonial head of state chosen by an electoral college of the two houses of Parliament and the elected members of the state legislative assemblies, for a five-year term." },
      { label: "Head of Government", value: "Prime Minister", attestation: "well-attested", note: "The prime minister and the council of ministers are collectively responsible to the lower house, the Lok Sabha, and must resign when it withholds confidence." },
      { label: "Legislature", value: "Bicameral", attestation: "well-attested", note: "Parliament: the Lok Sabha (House of the People), directly elected for five years, and the Rajya Sabha (Council of States), elected by the state legislatures and never wholly dissolved." },
      { label: "Electoral System", value: "First-past-the-post", attestation: "well-attested", note: "Single-member constituencies for the Lok Sabha; the presidency and Rajya Sabha seats are filled by single transferable vote, mirroring the method of [[single-transferable-vote]] used elsewhere." },
      { label: "Federal Structure", value: "28 states and 8 union territories", attestation: "well-attested", note: "States were reorganised on linguistic lines from 1956; the current count dates from the reorganisation of Jammu and Kashmir in 2019 and of Ladakh in the same year." },
      { label: "Official Languages", value: "Hindi and English at the union level; scheduled languages listed in the Eighth Schedule", attestation: "well-attested", note: "The constitution's Eighth Schedule names twenty-two scheduled languages; states determine their own official languages." },
    ],
    extras: {
      capital: "New Delhi",
      foundingYear: 1947,
      headOfState: "President",
      headOfGovernment: "Prime Minister",
      legislature: "Bicameral",
      electoralSystem: "First-past-the-post",
      freedomStatus: "Partly Free",
      democracyBand: "Flawed democracy",
      foundingEra: "20th century",
      governmentType: "Federal parliamentary republic",
      worldRegion: "South Asia",
    },
    relations: [
      { to: "constitution-of-india", kind: "governs", note: "The world's longest written national constitution, in force since 26 January 1950." },
      { to: "parliamentary-system", kind: "exemplifies", note: "The Westminster inheritance: a lower-house confidence rule, a ceremonial head of state, and collective ministerial responsibility." },
      { to: "federal-republic", kind: "exemplifies", note: "A union of states with a three-fold division of powers in the Seventh Schedule." },
      { to: "indian-independence", kind: "founded", note: "The transfer of power of August 1947 is the founding event the republic dates itself from." },
      { to: "indian-emergency", kind: "shaped", note: "The 1975–77 Emergency remains the republic's central lesson in constitutional safeguards." },
      { to: "br-ambedkar", kind: "influenced-by", note: "Chairman of the drafting committee and the constitution's principal voice in the Assembly." },
      { to: "mahatma-gandhi", kind: "influenced-by", note: "The independence movement's method of non-violent mass mobilisation shaped the republic's founding politics." },
      { to: "judicial-review", kind: "uses", note: "Articles 13, 32 and 226 give the higher courts power to set aside laws and executive action inconsistent with the constitution." },
      { to: "first-past-the-post", kind: "uses", note: "Lok Sabha and state assembly elections are contested in single-member districts decided by plurality." },
      { to: "universal-suffrage", kind: "uses", note: "Universal adult franchise from the first general election of 1951–52 — then the largest electorate the world had seen." },
      { to: "federalism", kind: "exemplifies", note: "A union model of federation: states are not treaty parties, and the union frame is indestructible." },
      { to: "non-alignment-movement", kind: "member-of", note: "A founder of the movement in 1961 and one of its principal early voices." },
    ],
    sources: [
      { work: "Official text: Constitution of India (1950, as amended)", tier: 1 },
      { work: "Encyclopædia Britannica — 'India'", tier: 1 },
      { work: "Granville Austin — The Indian Constitution: Cornerstone of a Nation", tier: 1 },
      { work: "B. Shiva Rao — The Framing of India's Constitution (six volumes)", tier: 2 },
      { work: "Election Commission of India — declared results archive", tier: 2 },
      { work: "Articles 368 and related amendment texts, Constitution of India", tier: 2 },
    ],
    history: [
      {
        year: 1947,
        headline: "Independence and dominion government",
        lead: "Power was transferred on 15 August 1947 under an Independence Act that made India a dominion with a governor-general acting on ministerial advice, while a Constituent Assembly doubled as the legislature and wrote the constitution it operated under.",
        facts: [
          { label: "State form", value: "British dominion under the Crown, governed by the Government of India Act 1935 as amended" },
          { label: "Legislature", value: "Constituent Assembly, acting also as the federal legislature" },
          { label: "Franchise", value: "Restricted — the Assembly was indirectly elected under the 1946 cabinet-mission scheme" },
        ],
      },
      {
        year: 1950,
        headline: "The republic founded",
        lead: "The constitution came into force on 26 January 1950, converting the dominion into a sovereign democratic republic with an elected president, an independent judiciary armed with [[judicial-review]], and a promise of universal adult franchise awaiting its first exercise.",
        facts: [
          { label: "Head of State", value: "President, elected by an electoral college" },
          { label: "Legislature", value: "Provisional Parliament until the first general election; bicameral Parliament from 1952" },
          { label: "Franchise", value: "Universal adult franchise enacted, voting age 21" },
        ],
      },
      {
        year: 1956,
        headline: "States reorganised on language",
        lead: "The States Reorganisation Act redrew the internal map along linguistic lines, converting the federation from an administrative into a cultural-linguistic map and settling the form of [[federalism]] the republic still uses.",
        facts: [
          { label: "Federal composition", value: "14 states and 6 union territories from 1 November 1956" },
          { label: "Principle", value: "Language as the primary basis of state boundaries" },
        ],
      },
      {
        year: 1976,
        headline: "The Emergency years",
        lead: "A state of internal emergency proclaimed in June 1975 suspended the normal working of the federal constitution; the 42nd amendment of 1976 centralised powers, curtailed judicial review and rewrote the preamble's description of the republic.",
        facts: [
          { label: "State", value: "Internal emergency in force; elections postponed" },
          { label: "Amendment", value: "The 42nd (1976) — later partly reversed by the 44th (1978)" },
          { label: "Courts", value: "Judicial review narrowed, later restored by the 44th amendment" },
        ],
      },
      {
        year: 1991,
        headline: "Market-reform federalism",
        lead: "The balance-of-payments crisis opened the reform era: industrial licensing dismantled, trade opened, and coalition politics began its long turn in the union government, shifting power in practice toward the states and the market.",
        facts: [
          { label: "Economy", value: "Liberalisation begun; licensing dismantled" },
          { label: "Party system", value: "Coalition era opening at the centre" },
        ],
      },
      {
        year: 2019,
        headline: "Majoritarian Lok Sabha",
        lead: "The general election returned a single-party majority for the second consecutive time; the state of Jammu and Kashmir's special constitutional status was read down by presidential order and the state was reorganised as union territories.",
        facts: [
          { label: "Constitutional change", value: "Special status of Jammu and Kashmir ended; state reorganised" },
          { label: "Lok Sabha", value: "17th Lok Sabha, single-party majority" },
        ],
      },
      {
        year: 2026,
        headline: "The union at present",
        lead: "The 18th Lok Sabha sits with a National Democratic Alliance majority; the federal map stands at 28 states and 8 union territories, and the constitution's amendment count continues to grow, as of November 2026.",
        facts: [
          { label: "Legislature", value: "18th Lok Sabha" },
          { label: "Federal composition", value: "28 states and 8 union territories" },
        ],
      },
    ],
    addedOn: "2026-10-01",
  },
];
