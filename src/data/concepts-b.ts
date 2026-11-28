import type { Entity } from "./types";

// Three entities added to complete the relation web (federalism as a concept,
// India's Emergency as an event, the Non-Aligned Movement as a movement).

export const conceptsB: Entity[] = [
  {
    id: "federalism",
    kind: "concept",
    name: "Federalism",
    status: "verified",
    lead:
      "Federalism is the constitutional division of power between a central government and regional governments that each rule directly over the same territory and people, with neither able to abolish the other. Where a unitary state concentrates sovereignty in one centre and merely delegates it, a federal order entrenches the division — usually in a written constitution whose amendment needs both levels' consent, and often in a court, armed with [[judicial-review]], to police the boundary. The modern form descends from the United States Constitution of 1787, which solved the dilemma the Articles of Confederation had left: a union strong enough to act, states strong enough to survive. Federalism's later variants — administrative, asymmetric, ethnolinguistic, consociational — carry that bargain into states as different as Germany, Canada, India and Ethiopia, each patching the same two standing problems: how to share revenue, and who decides when the two levels disagree.",
    facts: [
      { label: "Defining Feature", value: "Two constitutionally protected levels of government, each acting directly on the citizen", attestation: "well-attested", note: "Neither level legislates for the other; the division cannot be altered unilaterally." },
      { label: "First Modern Design", value: "United States Constitution, 1787", attestation: "well-attested", note: "The Philadelphia convention replaced the loose league of the Articles with dual sovereignty under a written frame." },
      { label: "Guardian", value: "Usually a constitutional court", attestation: "well-attested", note: "An umpire with power to hold the boundary between centre and regions against both." },
      { label: "Standing Problems", value: "Fiscal sharing and boundary disputes", attestation: "well-attested", note: "Who taxes, who spends, and who rules when powers overlap are the recurring fights of every federation." },
    ],
    relations: [
      { to: "sovereignty", kind: "part-of", note: "Federalism splits the claim of final authority between levels instead of locating it in one place." },
      { to: "separation-of-powers", kind: "contrasts-with", note: "One divides power by function across levels of rank; the other divides it by level across the same functions." },
      { to: "devolution", kind: "contrasts-with", note: "Devolution grants regional power by statute that the centre may recall; federalism entrenches it." },
      { to: "us-constitution", kind: "precursor-of", note: "The 1787 frame is the template most later federations adapted." },
      { to: "india", kind: "cited-by", note: "The union model: a federation the states cannot dissolve, run on linguistic states since 1956." },
    ],
    sources: [
      { work: "William H. Riker — Federalism: Origin, Operation, Significance", tier: 1 },
      { work: "K. C. Wheare — Federal Government", tier: 1 },
      { work: "Encyclopædia Britannica — 'Federalism'", tier: 2 },
    ],
    addedOn: "2026-11-28",
  },
  {
    id: "indian-emergency",
    kind: "event",
    name: "The Indian Emergency (1975–77)",
    status: "verified",
    lead:
      "The Emergency was the twenty-one-month suspension of normal constitutional government in [[india]], proclaimed on 25 June 1975 after a court disqualified the sitting prime minister on election-petition grounds and opposition parties called for the government's removal. Press censorship followed, opposition leaders were detained, and the 42nd amendment of 1976 rewrote the constitution's preamble and curtailed the courts. When elections returned in March 1977, the governing party lost decisively — the republic's clearest demonstration that even a shaken [[universal-suffrage|universal franchise]] could still overturn its own suspension. The restoration that followed repealed the worst of the amendments, made another proclamation of emergency harder, and left the episode as the central cautionary tale of the republic's constitutional history.",
    facts: [
      { label: "Proclaimed", value: "25 June 1975", attestation: "well-attested", note: "'Internal disturbance' was the ground used; the 44th amendment later replaced that phrase with 'armed rebellion'." },
      { label: "Ended", value: "March 1977, with the general election", attestation: "well-attested", note: "The governing party lost the election it called; power changed hands peacefully." },
      { label: "Constitutional Legacy", value: "The 42nd and 44th amendments", attestation: "well-attested", note: "The 42nd centralised and curtailed; the 44th (1978) reversed the worst of it and hardened the emergency provisions." },
      { label: "Detentions", value: "Tens of thousands of opposition workers and leaders held without trial", attestation: "well-attested" },
    ],
    relations: [
      { to: "india", kind: "shaped", note: "The republic's constitutional safeguards against executive overreach date from the restoration." },
      { to: "constitution-of-india", kind: "shaped", note: "The 42nd amendment (1976) and the corrective 44th (1978) bracket the episode." },
      { to: "universal-suffrage", kind: "influenced", note: "The 1977 election showed the franchise could undo its own suspension." },
      { to: "judicial-review", kind: "influenced", note: "The habeas corpus ruling of April 1976 remains the republic's most examined judgment." },
      { to: "civil-liberties", kind: "contrasts-with", note: "Censorship and detention without trial were the Emergency's daily practice." },
    ],
    sources: [
      { work: "Constitution of India — emergency provisions and the 42nd/44th amendments", tier: 1 },
      { work: "Granville Austin — Working a Democratic Constitution", tier: 1 },
      { work: "Encyclopædia Britannica — 'Indian Emergency'", tier: 2 },
    ],
    history: [
      {
        year: 1975,
        headline: "Proclamation",
        lead: "An election-petition judgment against the prime minister was followed within two weeks by an internal emergency; electricity to newspaper offices was cut the first night and opposition leaders were arrested by morning.",
        facts: [{ label: "Ground", value: "Internal disturbance under Article 352 as then worded" }],
      },
      {
        year: 1976,
        headline: "The 42nd amendment",
        lead: "The amendment swept through parliament under a prolonged whip: the preamble's 'sovereign democratic republic' became 'sovereign socialist secular democratic republic', and directives were placed above the fundamental rights the courts enforce.",
        facts: [{ label: "Courts", value: "Judicial review of constitutional amendments curtailed" }],
      },
      {
        year: 1977,
        headline: "The reversal election",
        lead: "Elections in March returned the opposition Janata alliance; the 44th amendment then rewrote the emergency provisions themselves, requiring 'armed rebellion' and written cabinet advice.",
        facts: [{ label: "Result", value: "Power transferred peacefully; safeguards entrenched" }],
      },
    ],
    addedOn: "2026-11-28",
  },
  {
    id: "non-alignment-movement",
    kind: "movement",
    name: "Non-Aligned Movement",
    status: "verified",
    lead:
      "The Non-Aligned Movement is the grouping of states, formalised at Belgrade in 1961, that declined to join either Cold War military bloc while remaining engaged with both. Its intellectual groundwork was laid at the Bandung conference of 1955, where newly independent Asian and African states met without the colonial powers; its principles — respect for sovereignty, non-intervention, peaceful settlement — drew on the [[un-charter]] and on the [[decolonisation-movement]] that produced its members. [[india]], under a diplomacy that made non-alignment its doctrine, was a founder alongside Yugoslavia, Egypt, Ghana and Indonesia. The movement never commanded its members' votes, and its summit declarations often outran its practical influence; but it gave the post-colonial world a collective voice in the United Nations, and its demand for a fairer economic order shaped the trade and development agenda of the 1970s.",
    facts: [
      { label: "Founded", value: "Belgrade summit, September 1961", attestation: "well-attested", note: "Twenty-five states attended the first summit; membership later grew past a hundred." },
      { label: "Forerunner", value: "Bandung Conference, April 1955", attestation: "well-attested", note: "Twenty-nine Asian and African states met without the colonial powers present." },
      { label: "Founder Leaders", value: "The heads of government of India, Yugoslavia, Egypt, Ghana and Indonesia", attestation: "well-attested", note: "The atlas records offices, not persons, for serving officials; these founder roles are historical." },
      { label: "Criteria of Membership", value: "Independence, non-participation in bilateral military blocs, no foreign bases on terms offensive to sovereignty", attestation: "well-attested" },
    ],
    relations: [
      { to: "india", kind: "led", note: "A founder member and one of the movement's principal early voices." },
      { to: "decolonisation-movement", kind: "spawned", note: "The movement gathered the states that decolonisation created." },
      { to: "un-charter", kind: "cited-by", note: "Its principles were framed as charter principles — sovereignty, non-intervention, settlement by peace." },
      { to: "united-nations", kind: "uses", note: "The general assembly was the movement's principal arena for collective argument." },
      { to: "cold-war", kind: "contrasts-with", note: "The movement's founding premise was refusal of the bloc system." },
    ],
    sources: [
      { work: "Final documents of the Bandung Conference (1955) and Belgrade Summit (1961)", tier: 1 },
      { work: "Encyclopædia Britannica — 'Non-Aligned Movement'", tier: 2 },
      { work: "V. Jackson — 'Non-Aligned Movement' in major reference works on international organisation", tier: 3 },
    ],
    addedOn: "2026-11-28",
  },

  {
    id: "cold-war",
    kind: "event",
    name: "The Cold War",
    status: "verified",
    lead:
      "The Cold War was the forty-year confrontation between the United States and the Soviet Union that organised world politics from the late 1940s to 1991 — a contest of alliances, ideas, arms and client states that stopped short of direct war between the principals. Its architecture was bipolar: two nuclear-armed blocs, each pledging collective defence, each sponsoring clients across the decolonising world, while a [[non-alignment-movement|movement of the non-aligned]] declined both. It froze Europe's division in 1961, flared into proxy wars in Korea, Vietnam and Afghanistan, and came nearest to breaking in October 1962. What ended it was not a treaty but a collapse of confidence in one pole: reform inside the Soviet Union, the opening of its economy's bankruptcy to view, and the [[fall-of-berlin-wall]] that removed the division's most visible wall. The order it left behind — the institutions, the nuclear regimes, the alliance maps — still frames the politics the atlas records.",
    facts: [
      { label: "Conventional Span", value: "1947\u20131991", attestation: "well-attested", note: "From the proclamation of the Truman Doctrine to the dissolution of the Soviet Union; historians mark earlier and later bookends." },
      { label: "Architecture", value: "Two nuclear-armed alliance blocs, each led by a superpower", attestation: "well-attested", note: "NATO from 1949 and the Warsaw Treaty Organisation from 1955 anchored the European division." },
      { label: "Nearest Point of Rupture", value: "The Cuban crisis of October 1962", attestation: "well-attested", note: "Thirteen days at the edge; the following years built the hotline and arms-control machinery in response." },
      { label: "Field of Contest", value: "Arms races, space, sport, development aid and proxy wars across the decolonising world", attestation: "well-attested" },
    ],
    relations: [
      { to: "non-alignment-movement", kind: "contrasts-with", note: "The movement's founding premise was refusal of the bloc system." },
      { to: "fall-of-berlin-wall", kind: "precursor-of", note: "The wall's fall marked the division's visible end and the order's unravelling." },
      { to: "nato", kind: "shaped", note: "The alliance was the western pole's standing instrument, and outlived the war that formed it." },
      { to: "united-nations", kind: "shaped", note: "Great-power veto politics froze parts of the organisation for four decades." },
      { to: "decolonisation-movement", kind: "shaped", note: "New states became the prize and the battlefield of superpower competition." },
      { to: "united-states", kind: "shaped", note: "The presidency's standing national-security machinery grew to Cold War scale within the 1787 frame." },
    ],
    sources: [
      { work: "John Lewis Gaddis — The Cold War: A New History", tier: 1 },
      { work: "Encyclop\u00e6dia Britannica — 'Cold War'", tier: 2 },
      { work: "National Security Archive document sets, George Washington University", tier: 3 },
    ],
    history: [
      {
        year: 1947,
        headline: "Doctrines drawn",
        lead: "Washington pledged support to states resisting armed minorities or outside pressure; Moscow consolidated its sphere in the east. The line between the blocs hardened into the century's organising fact.",
        facts: [{ label: "Turn", value: "The Truman Doctrine and the consolidation of the Soviet sphere" }],
      },
      {
        year: 1962,
        headline: "The Cuban crisis",
        lead: "Thirteen days over missiles in Cuba brought the two principals nearer to general war than at any point before or since; the aftermath built the machinery of deliberate communication.",
        facts: [{ label: "Aftermath", value: "Hotline agreement of 1963; the first arms-control steps" }],
      },
      {
        year: 1989,
        headline: "The wall opens",
        lead: "The border between the two Germanies opened on 9 November 1989; within two years the union that anchored the eastern bloc had dissolved.",
        facts: [{ label: "End", value: "Soviet dissolution, December 1991" }],
      },
    ],
    addedOn: "2026-11-28",
  },
];
