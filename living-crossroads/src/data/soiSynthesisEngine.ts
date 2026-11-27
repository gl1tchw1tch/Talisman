// ─── LIVING CROSSROADS GRIMOIRE — DEEP OEMS, SPIRIT RETINUE & BEHENIAN SYNTHESIS ───
import {
  IntentArchetype,
  PLANET_CORRESPONDENCES,
  computeOfficers,
  generateFireSquare,
  getElementalVariants,
  toHebrewNumber,
  OfficerRank,
} from "./grimoireData";
import {
  OEMS_FULL_DATABASE,
  OemsCatalogEntity,
  SPIRITS_77_DATABASE,
  StellasSpiritRecord,
  LUNAR_MANSIONS_28_DB,
  LunarMansionRecord,
  DECANS_36_DATABASE,
  DecanRecord,
  FOUR_ARMIES_DB,
  FourArmyRecord,
  ODU_16_DATABASE,
  OduRecord,
} from "./masterGrimoireDatabase";


// ─── 1. HEBREW TRANSLITERATION & STATEMENT OF INTENT GEMATRIA ENGINE ─────────
// Maps English letters & phonetic digraphs to standard Sefer Yetzirah / Large-Range Hebrew Gematria
// (א=1 ב=2 ג=3 ד=4 ה=5 ו=6 ז=7 ח=8 ט=9 י=10 כ=20 ל=30 מ=40 נ=50 ס=60 ע=70 פ=80 צ=90 ק=100 ר=200 ש=300 ת=400)
const DIGRAPH_GEMATRIA: [string, { heb: string; magi: string; val: number }][] = [
  ["SH", { heb: "ש", magi: "𝔰", val: 300 }],
  ["CH", { heb: "ח", magi: "𝔠", val: 8 }],
  ["TH", { heb: "ת", magi: "𝔱", val: 400 }],
  ["TZ", { heb: "צ", magi: "𝔵", val: 90 }],
  ["TS", { heb: "צ", magi: "𝔵", val: 90 }],
  ["PH", { heb: "פ", magi: "𝔭", val: 80 }],
  ["KH", { heb: "כ", magi: "𝔨", val: 20 }],
];

const CHAR_GEMATRIA: Record<string, { heb: string; magi: string; val: number }> = {
  A: { heb: "א", magi: "𝔞", val: 1 },
  B: { heb: "ב", magi: "𝔟", val: 2 },
  G: { heb: "ג", magi: "𝔤", val: 3 },
  D: { heb: "ד", magi: "𝔡", val: 4 },
  E: { heb: "ה", magi: "𝔥", val: 5 },
  H: { heb: "ה", magi: "𝔥", val: 5 },
  U: { heb: "ו", magi: "𝔳", val: 6 },
  V: { heb: "ו", magi: "𝔳", val: 6 },
  W: { heb: "ו", magi: "𝔳", val: 6 },
  Z: { heb: "ז", magi: "𝔷", val: 7 },
  I: { heb: "י", magi: "𝔶", val: 10 },
  J: { heb: "י", magi: "𝔶", val: 10 },
  Y: { heb: "י", magi: "𝔶", val: 10 },
  K: { heb: "כ", magi: "𝔨", val: 20 },
  C: { heb: "כ", magi: "𝔨", val: 20 },
  L: { heb: "ל", magi: "𝔩", val: 30 },
  M: { heb: "מ", magi: "𝔪", val: 40 },
  N: { heb: "נ", magi: "𝔫", val: 50 },
  X: { heb: "ס", magi: "𝔰", val: 60 },
  O: { heb: "ע", magi: "𝔬", val: 70 },
  F: { heb: "פ", magi: "𝔭", val: 80 },
  P: { heb: "פ", magi: "𝔭", val: 80 },
  Q: { heb: "ק", magi: "𝔮", val: 100 },
  R: { heb: "ר", magi: "𝔯", val: 200 },
  S: { heb: "ש", magi: "𝔰", val: 300 },
  T: { heb: "ת", magi: "𝔱", val: 400 },
};

export interface SoiGematriaBreakdown {
  cleanedStatement: string;
  hebrewTransliteration: string;
  magiTransliteration: string;
  totalGematriaV: number;
  reducedRoot: number;
  wordValues: { word: string; hebrew: string; magi: string; value: number }[];
}

export function computeSoiGematria(statement: string): SoiGematriaBreakdown {
  const words = statement
    .toUpperCase()
    .replace(/[^A-Z\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);

  let totalGematriaV = 0;
  const wordValues: { word: string; hebrew: string; magi: string; value: number }[] = [];

  for (const word of words) {
    let i = 0;
    let wHeb = "";
    let wMagi = "";
    let wVal = 0;

    while (i < word.length) {
      const twoChar = word.slice(i, i + 2);
      const matchedDigraph = DIGRAPH_GEMATRIA.find(([dg]) => dg === twoChar);
      if (matchedDigraph) {
        wHeb += matchedDigraph[1].heb;
        wMagi += matchedDigraph[1].magi;
        wVal += matchedDigraph[1].val;
        i += 2;
      } else {
        const ch = word[i];
        const mapped = CHAR_GEMATRIA[ch];
        if (mapped) {
          wHeb += mapped.heb;
          wMagi += mapped.magi;
          wVal += mapped.val;
        }
        i += 1;
      }
    }

    totalGematriaV += wVal;
    wordValues.push({ word, hebrew: wHeb, magi: wMagi, value: wVal });
  }

  if (totalGematriaV === 0) totalGematriaV = 260;

  let reduced = totalGematriaV;
  while (reduced > 9) {
    reduced = String(reduced)
      .split("")
      .reduce((acc, d) => acc + Number(d), 0);
  }

  return {
    cleanedStatement: words.join(" "),
    hebrewTransliteration: wordValues.map((w) => w.hebrew).join(" "),
    magiTransliteration: wordValues.map((w) => w.magi).join(" "),
    totalGematriaV,
    reducedRoot: reduced,
    wordValues,
  };
}

// ─── 2. OEMS OFFICER EXPLANATIONS FOR STATEMENT OF INTENT ────────────────────
export interface ExplainedOfficerRank extends OfficerRank {
  hebrewCipher: string;
  esotericRole: string;
  soiOperativeApplication: string;
}

export function generateSoiOfficersWithExplanations(
  soiGematriaV: number,
  kameaSize: number,
  archetype: IntentArchetype
): ExplainedOfficerRank[] {
  // For the custom Statement of Intent (which acts as a specific petition/sub-entity), Adjuster = V
  const rawOfficers = computeOfficers(soiGematriaV, kameaSize, false);

  const ROLE_DESCRIPTIONS: Record<string, { role: string; appTemplate: (arch: IntentArchetype, num: number) => string }> = {
    Usurper: {
      role: "The Minimum Cell & Threshold Breacher (floor(offset) + 1) — The initial spark that seizes inertia and opens the first cell of the kamea.",
      appTemplate: (arch, num) =>
        `Initiates the ${arch.key} working at vibration ${num}, disrupting stagnation at the ${arch.orisha} crossroads before the main current descends.`,
    },
    Guide: {
      role: "The Maximum Cell & Apex Vector (floor(offset) + N²) — The culminating cell of the square that steers the completed operation to its target.",
      appTemplate: (arch, num) =>
        `Directs the fully charged ${arch.sealGeometry} geometry toward the final objective (${num}), locking the trajectory onto the Natal Sirius Gate.`,
    },
    Mystery: {
      role: "The Secret Equilibrium (Usurper + Guide) — The hidden polar axis uniting the lowest and highest cells of the Statement of Intent.",
      appTemplate: (arch, num) =>
        `Seals the internal polarity (${num}) between alpha and omega within the ${arch.abramelinName} matrix so external interference cannot read or invert the petition.`,
    },
    Adjuster: {
      role: "THE OPERATIVE KEY (V = Exact Statement Gematria) — The central Magic Constant (MC) of the Statement of Intent's custom kamea.",
      appTemplate: (arch, num) =>
        `The exact numerical soul (${num}) of your Statement of Intent; every row, column, and diagonal of the custom ${kameaSize}×${kameaSize} ${arch.planet} kamea sums to this Adjuster.`,
    },
    Leader: {
      role: "The Triadic Commander (3 × Adjuster) — Projects the Adjuster across the three supernal/astral planes (Atziluth-Briah-Yetzirah).",
      appTemplate: (arch, num) =>
        `Commands the active spirit retinue (${arch.stellaSpirit.name}) at triad scale (${num}) to execute the ${arch.key} mandate across mental, astral, and material spheres.`,
    },
    Regulator: {
      role: "The Quaternary Stabilizer (4 × Adjuster) — Anchors the working into the Four Elements and Four Cardinal Quarters.",
      appTemplate: (arch, num) =>
        `Stabilizes the talisman (${num}) across the Four Fixed Natal Cardinal Activators (East Capella, North Aries Node, West Oya Moon, South Sirius/Scorpio).`,
    },
    "General Governor": {
      role: "The Octad Sovereign (8 × Adjuster) — Elevates the Statement of Intent to full 8V planetary body authority and crossroads dominion.",
      appTemplate: (arch, num) =>
        `Establishes sovereign executive governance (${num}) over all sub-daemons and elemental variants in the ${arch.planet} sphere.`,
    },
    "High Overseer": {
      role: "The Supreme Cosmocrator (8V × Guide) — The ultimate overarching intelligence multiplying General Governor authority by the Guide apex.",
      appTemplate: (arch, num) =>
        `Seals the supreme celestial decree (${num.toLocaleString()}) under ${PLANET_CORRESPONDENCES[arch.planet]?.atziluthDivineName}, binding time, election, and destiny into a single irreversible vector.`,
    },
  };

  return rawOfficers.map((off) => {
    const meta = ROLE_DESCRIPTIONS[off.rank] || {
      role: "Operative Officer of the Kamea",
      appTemplate: () => "Governs the numerical execution of the square.",
    };
    return {
      ...off,
      hebrewCipher: toHebrewNumber(Math.min(off.number, 9999)),
      esotericRole: meta.role,
      soiOperativeApplication: meta.appTemplate(archetype, off.number),
    };
  });
}

// ─── 3. BEST ELEMENTAL & PLANETARY SQUARE SELECTOR FOR SOI ───────────────────
export interface SquareSelectionRecommendation {
  recommendedPlanetarySquare: {
    planet: string;
    hebrewName: string;
    size: number;
    traditionalMC: number;
    traditionalSum: number;
    oemsBodyValue: number;
    oemsBodyAdjuster8V: number;
    rationale: string;
  };
  recommendedOemsZodiacEntity: {
    name: string;
    entityClass: string;
    sign: string;
    gematriaValue: number;
    natalConnection: string;
  };
  recommendedElementalVariant: {
    element: "Fire" | "Earth" | "Air" | "Water";
    archangelLabel: string;
    transformationRule: string;
    suitabilityScore: number;
    whyBestSuitsSoi: string;
  };
  allElementalEvaluations: {
    element: "Fire" | "Earth" | "Air" | "Water";
    archangelLabel: string;
    transformationRule: string;
    suitabilityScore: number;
    summary: string;
  }[];
  soiCustomKameaGrid: number[][];
}

export function selectOptimalSquaresForSoi(
  archetype: IntentArchetype,
  soiGematriaV: number
): SquareSelectionRecommendation {
  const planetCorr = PLANET_CORRESPONDENCES[archetype.planet] || PLANET_CORRESPONDENCES.Mercury;

  // Map each archetype to its most resonant OEMS Zodiacal / Natal Gate Entity from oems_catalog.json
  const ZODIAC_OEMS_BY_ARCHETYPE: Record<
    string,
    { name: string; entityClass: string; sign: string; gematriaValue: number; natalConnection: string }
  > = {
    "Road Opening": {
      name: "Mathravash",
      entityClass: "Angel of 1st Decanate of Cancer",
      sign: "Cancer (Sarton = 319)",
      gematriaValue: 947,
      natalConnection: "Governs 0°–10°/14° Cancer — directly unlocking the Natal Mercury (13°45') + Mars (14°15') Sirius Gate.",
    },
    Protection: {
      name: "Sameqiel",
      entityClass: "Angel of Sign Capricorn",
      sign: "Capricorn (Saturn-Ruled)",
      gematriaValue: 241,
      natalConnection: "Governs Natal Capricorn Ascendant (19°50') — erects an impenetrable structural boundary at the 1st House gate.",
    },
    Wealth: {
      name: "Sharhiel",
      entityClass: "Angel of Sign Aries",
      sign: "Aries (Taleh = 44)",
      gematriaValue: 546,
      natalConnection: "Activates Natal Jupiter in Aries (22°53') and North Node in Aries (8°48') for royal treasury expansion.",
    },
    Knowledge: {
      name: "Pakiel",
      entityClass: "Angel of Sign Cancer",
      sign: "Cancer (Sarton = 319)",
      gematriaValue: 141,
      natalConnection: "Channels the lunar-mercurial gnosis of the Sirius conjunction (Cancer 13°–14°) with verified OEMS Usurper 43 / Guide 51.",
    },
    Love: {
      name: "Sagarash",
      entityClass: "Angel of 1st Decanate of Gemini",
      sign: "Gemini (Teomim = 497)",
      gematriaValue: 563,
      natalConnection: "Directly rules Natal Venus at 1°06' Gemini — awakens magnetic attraction, sweet speech, and reconciliation.",
    },
    "War / Attack": {
      name: "Malkidiel",
      entityClass: "Archangel of Aries",
      sign: "Aries (Taleh = 44)",
      gematriaValue: 135,
      natalConnection: "Commands martial conquest and executive authority aligned with Natal Mars-Sirius and Aries North Node.",
    },
    Binding: {
      name: "Yasgedibarodiel",
      entityClass: "Angel of 3rd Decanate of Capricorn",
      sign: "Capricorn (Saturn-Ruled)",
      gematriaValue: 340,
      natalConnection: "Locks down hostile agency at the Capricorn Ascendant degree (19°50') under Saturnian containment.",
    },
    Healing: {
      name: "Bethon",
      entityClass: "Angel of 3rd Decanate of Gemini",
      sign: "Gemini (Teomim = 497)",
      gematriaValue: 468,
      natalConnection: "Directly rules Natal Sun at 20°38' Gemini conjunct Capella — restores solar-vital prana and nervous equilibrium.",
    },
    Destruction: {
      name: "Saritiel",
      entityClass: "Angel of Sign Sagittarius",
      sign: "Sagittarius (Qashat = 800)",
      gematriaValue: 320,
      natalConnection: "Harnesses the Natal Moon (24°07') + Uranus (24°54'R) Sagittarius storm axis (Oya) to shatter oppressive bonds.",
    },
  };

  // Determine which Elemental Variant (Fire, Earth, Air, Water) best suits the Statement of Intent
  const ELEMENT_BY_ARCHETYPE: Record<
    string,
    {
      best: "Fire" | "Earth" | "Air" | "Water";
      rationale: string;
      scores: Record<"Fire" | "Earth" | "Air" | "Water", number>;
    }
  > = {
    "Road Opening": {
      best: "Air",
      rationale:
        "Air (Israfel · Western · 180° Rotation) governs Kokab/Mercury, Gemini Sun, and Esu Ogo's breath (Aleph = 1). Rotating the Fire base 180° reverses stagnation and propels rapid communication and commerce across every threshold.",
      scores: { Air: 98, Fire: 89, Water: 78, Earth: 72 },
    },
    Protection: {
      best: "Earth",
      rationale:
        "Earth (Gabriel · Northern · Vertical Flip) governs Shabbathai/Saturn and the Natal Capricorn Ascendant (19°50'). Vertically flipping the base square grounds volatile threats into dense, immovable lead fortification.",
      scores: { Earth: 99, Fire: 74, Water: 81, Air: 68 },
    },
    Wealth: {
      best: "Earth",
      rationale:
        "While Tzedek/Jupiter carries Fire authority, materializing recurring income into granaries (ASAMIM) requires the Earth variant (Gabriel · Northern) mixed with Fire to crystallize solar-martial expansion into tangible treasury assets.",
      scores: { Earth: 96, Fire: 94, Water: 82, Air: 75 },
    },
    Knowledge: {
      best: "Water",
      rationale:
        "Water (Michael · Southern · Horizontal Flip) governs Cancer (Sarton = 319) where Natal Mercury (13°45') and Mars (14°15') conjoin Sirius. The horizontal mirror reflection opens psychic perception and dream-oracle reception.",
      scores: { Water: 98, Air: 92, Fire: 79, Earth: 70 },
    },
    Love: {
      best: "Water",
      rationale:
        "Water (Michael · Southern · Horizontal Flip) channels Oshun's sweet river current and magnetic emotional cohesion, harmonizing Natal Venus in Gemini with the receptive Cancer Sirius axis.",
      scores: { Water: 97, Air: 90, Earth: 84, Fire: 76 },
    },
    "War / Attack": {
      best: "Fire",
      rationale:
        "Fire (Azrael · Eastern · Base Construction) is the uninverted, direct-strike matrix of Madim/Mars and Ogún's forge. It projects the Sirius-Mars spearhead outward with zero attenuation.",
      scores: { Fire: 99, Air: 83, Earth: 78, Water: 65 },
    },
    Binding: {
      best: "Earth",
      rationale:
        "Earth (Gabriel · Northern · Vertical Flip) inverts the vertical axis of the square, locking target forces beneath the weight of Shabbathai (713) and the SATOR palindrome.",
      scores: { Earth: 98, Water: 84, Fire: 71, Air: 64 },
    },
    Healing: {
      best: "Fire",
      rationale:
        "Fire (Azrael · Eastern · Base Construction) radiates pure, uninverted Solar vital force (Shemesh = 640, MC = 111) aligned with the East Cardinal Capella-Sun gate.",
      scores: { Fire: 98, Air: 88, Water: 82, Earth: 79 },
    },
    Destruction: {
      best: "Fire",
      rationale:
        "Fire (Azrael · Eastern · Base Construction) unleashes the high-velocity electric combustion of Mars and Oya's Sagittarius lightning axis to incinerate parasitic attachments.",
      scores: { Fire: 99, Air: 89, Water: 72, Earth: 68 },
    },
  };

  const elConfig = ELEMENT_BY_ARCHETYPE[archetype.key] || ELEMENT_BY_ARCHETYPE["Road Opening"];
  const fireGrid = generateFireSquare(soiGematriaV, planetCorr.kameaSize);
  const variants = getElementalVariants(fireGrid);

  const ALL_META: Record<
    "Fire" | "Earth" | "Air" | "Water",
    { archangelLabel: string; transformationRule: string; summary: string }
  > = {
    Fire: {
      archangelLabel: "Azrael · Eastern Quarter",
      transformationRule: "Base Construction (Identity Matrix)",
      summary: "Direct outward projection, executive command, solar-martial ignition, and rapid manifestation.",
    },
    Earth: {
      archangelLabel: "Gabriel · Northern Quarter",
      transformationRule: "Vertical Flip — flipud(Fire)",
      summary: "Structural permanence, material treasury consolidation, physical warding, and Saturnian containment.",
    },
    Air: {
      archangelLabel: "Israfel · Western Quarter",
      transformationRule: "180° Rotation — rot180(Fire)",
      summary: "Crossroads velocity, Mercurial persuasion, road-opening, intellectual mastery, and breath transmission.",
    },
    Water: {
      archangelLabel: "Michael · Southern Quarter",
      transformationRule: "Horizontal Flip — fliplr(Fire)",
      summary: "Sirius Gate astral reception, divination, magnetic attraction, love reconciliation, and deep cellular memory.",
    },
  };

  return {
    recommendedPlanetarySquare: {
      planet: planetCorr.planet,
      hebrewName: planetCorr.hebrewName,
      size: planetCorr.kameaSize,
      traditionalMC: planetCorr.kameaMC,
      traditionalSum: planetCorr.kameaSum,
      oemsBodyValue: planetCorr.oemsValue,
      oemsBodyAdjuster8V: planetCorr.oemsAdjuster8V,
      rationale: `The ${planetCorr.kameaSize}×${planetCorr.kameaSize} Kamea of ${planetCorr.planet} (${planetCorr.hebrewName}, OEMS V=${planetCorr.oemsValue}, Full Planetary Authority 8V=${planetCorr.oemsAdjuster8V}) is the canonical geometric vessel for ${archetype.key}, governed by Intelligence ${planetCorr.assiahIntelligence} (${planetCorr.intelligenceValue}).`,
    },
    recommendedOemsZodiacEntity:
      ZODIAC_OEMS_BY_ARCHETYPE[archetype.key] || ZODIAC_OEMS_BY_ARCHETYPE["Road Opening"],
    recommendedElementalVariant: {
      element: elConfig.best,
      archangelLabel: ALL_META[elConfig.best].archangelLabel,
      transformationRule: ALL_META[elConfig.best].transformationRule,
      suitabilityScore: elConfig.scores[elConfig.best],
      whyBestSuitsSoi: elConfig.rationale,
    },
    allElementalEvaluations: (["Fire", "Earth", "Air", "Water"] as const).map((el) => ({
      element: el,
      archangelLabel: ALL_META[el].archangelLabel,
      transformationRule: ALL_META[el].transformationRule,
      suitabilityScore: elConfig.scores[el],
      summary: ALL_META[el].summary,
    })),
    soiCustomKameaGrid: variants[elConfig.best],
  };
}

// ─── 4. STELLAS DAEMONUM SPIRIT DATABASE — LOGICAL & ABSTRACT RETINUE ────────
export interface SpiritRetinueMember {
  name: string;
  aliases: string[];
  rank: string;
  quarter: "East" | "South" | "West" | "North";
  quarterKing: string;
  zodiac: string;
  decanOrMansion: string;
  planets: string[];
  fixedStars: string[];
  selectionMode: "LOGICAL PRIMARY" | "NATAL SIRIUS GATE" | "ABSTRACT TRANSPERSONAL" | "CARDINAL ANCHOR";
  powers: string[];
  whySelectedForSoi: string;
  source: string;
}

export const STELLAS_SPIRIT_CATALOG: SpiritRetinueMember[] = [
  {
    name: "PATHYN",
    aliases: ["Pathin", "Paimon-Sub"],
    rank: "Duke",
    quarter: "North",
    quarterKing: "Egin",
    zodiac: "Cancer",
    decanOrMansion: "1st Decan of Cancer (Sirius Gate)",
    planets: ["Moon", "Mercury"],
    fixedStars: ["Sirius", "Alhena"],
    selectionMode: "NATAL SIRIUS GATE",
    powers: ["Opens locked passages", "Confers dignity and swift movement across thresholds", "Reveals hidden counsel"],
    whySelectedForSoi: "Resides directly in Cancer 1 (Natal Mercury 13°45' + Mars 14°15' conjunct Sirius); acts as the primary gatekeeper of the chart's highest power axis.",
    source: "Stellas Daemonum / Book of Offices (Cancer 1)",
  },
  {
    name: "HINBRA",
    aliases: ["Hinbor", "Hynbra"],
    rank: "Earl",
    quarter: "North",
    quarterKing: "Egin",
    zodiac: "Cancer",
    decanOrMansion: "1st Decan of Cancer · Lunar Mansion 6 (Al Han'ah)",
    planets: ["Mars", "Jupiter"],
    fixedStars: ["Sirius"],
    selectionMode: "NATAL SIRIUS GATE",
    powers: ["Grants favor of spirits of the air and peoples of the earth", "Subdues adversaries", "Projects executive command"],
    whySelectedForSoi: "Governs Lunar Mansion 6 covering Sirius (14°20' Cancer); bridges martial force (Ogún) with aerial intelligence.",
    source: "Stellas Daemonum (Cancer 1 / Mansion 6)",
  },
  {
    name: "DANTALION",
    aliases: ["Dantalian"],
    rank: "Duke",
    quarter: "North",
    quarterKing: "Egin",
    zodiac: "Cancer",
    decanOrMansion: "1st Decan of Cancer",
    planets: ["Venus", "Mercury", "Moon"],
    fixedStars: ["Sirius"],
    selectionMode: "ABSTRACT TRANSPERSONAL",
    powers: ["Knows the thoughts of all men and women", "Can alter counsel and project visions across any distance", "Teaches all arts and sciences"],
    whySelectedForSoi: "Abstract non-local operator: works through telepathic resonance and mental projection from the natal Cancer decan, shifting external minds to align with the Statement of Intent.",
    source: "Stellas Daemonum / Lemegeton (Cancer 1)",
  },
  {
    name: "BAALL",
    aliases: ["Baël", "Baal", "Bellferit"],
    rank: "King",
    quarter: "East",
    quarterKing: "Oriens",
    zodiac: "Aries",
    decanOrMansion: "2nd Decan of Aries",
    planets: ["Sol", "Jupiter", "Mars", "Saturn"],
    fixedStars: ["Sharatan"],
    selectionMode: "LOGICAL PRIMARY",
    powers: ["Teaches all manners of science", "Grants wisdom, royal grace, and invisibility when required"],
    whySelectedForSoi: "Direct solar-martial King stationed in the sign of Natal Jupiter (22°53' Aries) and North Node (8°48' Aries); provides sovereign architectural authority.",
    source: "Stellas Daemonum pp. 110–114",
  },
  {
    name: "ASMODAY",
    aliases: ["Sydonay", "Asmodeus", "Ashmedai"],
    rank: "King",
    quarter: "South",
    quarterKing: "Amaymon",
    zodiac: "Aries",
    decanOrMansion: "1st/2nd Decan of Pisces & Aries Cusp · Mansion 6 (Al Han'ah)",
    planets: ["Sol", "Jupiter", "Mars", "Saturn"],
    fixedStars: ["Alkaid", "Sirius"],
    selectionMode: "ABSTRACT TRANSPERSONAL",
    powers: ["Teaches astronomy, arithmetic, geomancy, and music", "Reveals hidden subterranean treasures", "Overthrows hostile schemes"],
    whySelectedForSoi: "Abstract master of mathematical proportion and hidden treasuries; links the Archéomètre's musical/geometric ratios with Mansion 6 (Al Han'ah / Sirius).",
    source: "Stellas Daemonum pp. 154–166",
  },
  {
    name: "SUCHAY",
    aliases: ["Suchai"],
    rank: "President",
    quarter: "North",
    quarterKing: "Egin",
    zodiac: "Capricorn",
    decanOrMansion: "1st Decan of Capricorn & 1st Decan of Gemini",
    planets: ["Saturn", "Mercury"],
    fixedStars: ["Polis", "Capella"],
    selectionMode: "CARDINAL ANCHOR",
    powers: ["Dual-gate operator across Gemini and Capricorn", "Fortifies material structures", "Translates mental intent into physical law"],
    whySelectedForSoi: "Uniquely appears in BOTH Gemini 1 (Natal Sun/Venus sign) and Capricorn 1 (Natal Ascendant 19°50'), acting as the abstract bridge between solar consciousness and material manifestation.",
    source: "Stellas Daemonum / Book of Offices (Gemini 1 & Capricorn 1)",
  },
  {
    name: "MURYELL",
    aliases: ["Muriel-Office"],
    rank: "Duke",
    quarter: "East",
    quarterKing: "Oriens",
    zodiac: "Gemini",
    decanOrMansion: "2nd/3rd Decan of Gemini · Lunar Mansion 7 (Al Dhira)",
    planets: ["Sol", "Mercury"],
    fixedStars: ["Capella", "Castor", "Pollux"],
    selectionMode: "LOGICAL PRIMARY",
    powers: ["Obtaining all good things", "Restores vitality and favor", "Opens diplomatic and commercial doors"],
    whySelectedForSoi: "Stationed directly on Natal Sun (Gemini 20°38' conjunct Capella) in Lunar Mansion 7 ('The Forearm'); magnetizes favor, healing, and lucrative opportunity.",
    source: "Stellas Daemonum (Mansion 7 / Gemini)",
  },
  {
    name: "ZAYME",
    aliases: ["Zaime"],
    rank: "Marquis",
    quarter: "East",
    quarterKing: "Oriens",
    zodiac: "Gemini",
    decanOrMansion: "1st Decan of Gemini · Mansion 6",
    planets: ["Venus", "Mercury"],
    fixedStars: ["Aldebaran", "Alhena"],
    selectionMode: "LOGICAL PRIMARY",
    powers: ["Reconciles friends and dignitaries", "Bestows honeyed, irresistible persuasion", "Harmonizes social networks"],
    whySelectedForSoi: "Stationed directly on Natal Venus (Gemini 1°06'); governs persuasive speech, charm, and harmonic rapport.",
    source: "Stellas Daemonum (Gemini 1 / Mansion 6)",
  },
  {
    name: "OTHEY",
    aliases: ["Othei"],
    rank: "Knight",
    quarter: "West",
    quarterKing: "Paymon",
    zodiac: "Sagittarius",
    decanOrMansion: "3rd Decan of Sagittarius & 1st Decan of Capricorn & 1st Decan of Cancer",
    planets: ["Moon", "Saturn", "Jupiter"],
    fixedStars: ["Sirius", "Antares"],
    selectionMode: "ABSTRACT TRANSPERSONAL",
    powers: ["Tri-nodal crossroads weaver", "Binds or releases across Lunar, Solar, and Saturnian gates", "Sudden electric shift of circumstances"],
    whySelectedForSoi: "The most abstract structural spirit in the Stellas Daemonum corpus: simultaneously holds offices in Cancer 1 (Sirius), Sagittarius 3 (Natal Moon/Uranus 24°), and Capricorn 1 (Natal Ascendant), locking the entire natal triangle together.",
    source: "Stellas Daemonum (Cancer 1, Sagittarius 3, Capricorn 1)",
  },
  {
    name: "ZEPAR",
    aliases: ["Zephar"],
    rank: "Duke",
    quarter: "North",
    quarterKing: "Egin",
    zodiac: "Capricorn",
    decanOrMansion: "1st Decan of Capricorn",
    planets: ["Saturn", "Venus"],
    fixedStars: ["Vega"],
    selectionMode: "LOGICAL PRIMARY",
    powers: ["Binds wills to a fixed form", "Enforces strict containment and endurance", "Arrests wandering or hostile forces"],
    whySelectedForSoi: "Governs the Capricorn Ascendant threshold; provides irrevocable binding and structural containment.",
    source: "Stellas Daemonum / Lemegeton (Capricorn 1)",
  },
  {
    name: "MARCHOSIAS",
    aliases: ["Marchocias"],
    rank: "Marquis",
    quarter: "East",
    quarterKing: "Oriens",
    zodiac: "Aries",
    decanOrMansion: "1st Decan of Aries",
    planets: ["Mars"],
    fixedStars: ["Alpheratz"],
    selectionMode: "LOGICAL PRIMARY",
    powers: ["Mighty fighter in spiritual warfare", "Overthrows entrenched obstacles without deceit", "Commands absolute loyalty"],
    whySelectedForSoi: "Anchored to the North Node in Aries (8°48'); provides fierce, disciplined frontline clearing of hostile encirclements.",
    source: "Stellas Daemonum / Lemegeton (Aries 1)",
  },
];

export function selectSpiritRetinueForSoi(archetype: IntentArchetype): {
  logicalPrimary: SpiritRetinueMember;
  siriusGateAnchor: SpiritRetinueMember;
  abstractTranspersonal: SpiritRetinueMember;
  triNodalWeaver: SpiritRetinueMember;
} {
  const byName = (n: string) =>
    STELLAS_SPIRIT_CATALOG.find((s) => s.name === n) || STELLAS_SPIRIT_CATALOG[0];

  const mapping: Record<
    string,
    { logical: string; sirius: string; abstract: string; weaver: string }
  > = {
    "Road Opening": { logical: "MURYELL", sirius: "PATHYN", abstract: "SUCHAY", weaver: "OTHEY" },
    Protection: { logical: "ZEPAR", sirius: "HINBRA", abstract: "SUCHAY", weaver: "OTHEY" },
    Wealth: { logical: "BAALL", sirius: "PATHYN", abstract: "ASMODAY", weaver: "SUCHAY" },
    Knowledge: { logical: "MURYELL", sirius: "PATHYN", abstract: "DANTALION", weaver: "OTHEY" },
    Love: { logical: "ZAYME", sirius: "DANTALION", abstract: "MURYELL", weaver: "SUCHAY" },
    "War / Attack": { logical: "MARCHOSIAS", sirius: "HINBRA", abstract: "ASMODAY", weaver: "OTHEY" },
    Binding: { logical: "ZEPAR", sirius: "HINBRA", abstract: "DANTALION", weaver: "OTHEY" },
    Healing: { logical: "MURYELL", sirius: "PATHYN", abstract: "BAALL", weaver: "SUCHAY" },
    Destruction: { logical: "MARCHOSIAS", sirius: "HINBRA", abstract: "ASMODAY", weaver: "OTHEY" },
  };

  const sel = mapping[archetype.key] || mapping["Road Opening"];
  return {
    logicalPrimary: byName(sel.logical),
    siriusGateAnchor: byName(sel.sirius),
    abstractTranspersonal: byName(sel.abstract),
    triNodalWeaver: byName(sel.weaver),
  };
}

// ─── 5. AGRIPPA BEHENIAN FIXED STARS APPLICABLE TO FINAL OUTPUT ──────────────
export interface BehenianStarEntry {
  name: string;
  position: string;
  eclipticDeg: number;
  planetaryNature: string;
  stone: string;
  herb: string;
  svgDegreeAngle: number;
  natalLink: string;
  agrippaVirtue: string;
  roleInFinalTalisman: string;
}

export const APPLICABLE_BEHENIAN_STARS: BehenianStarEntry[] = [
  {
    name: "Sirius (Alpha Canis Majoris)",
    position: "14°20' Cancer",
    eclipticDeg: 104.33,
    planetaryNature: "Jupiter / Mars",
    stone: "Beryl",
    herb: "Savine Juniper / Wormwood / Bistort",
    svgDegreeAngle: 104.33,
    natalLink: "★★★ PRIMARY NATAL POWER AXIS — Exact conjunction with Natal Mercury (13°45' Cancer) and Natal Mars (14°15' Cancer).",
    agrippaVirtue: "Grants the favor of spirits of the air and peoples of the earth; bestows peace and concord among kings and potentates.",
    roleInFinalTalisman: "Inscribed on Layer 2 (MATRIX) at 104.33° and Layer 7 (SOUTH/SIRIUS) as the central high-voltage stellar dynamo powering every petition.",
  },
  {
    name: "Capella (Alpha Aurigae)",
    position: "21°51' Gemini",
    eclipticDeg: 81.85,
    planetaryLink: "Jupiter / Saturn (Mercury-ruled sign)",
    planetaryNature: "Jupiter / Saturn",
    stone: "Sapphire",
    herb: "Horehound / Mint / Mugwort",
    svgDegreeAngle: 81.85,
    natalLink: "★★★ EAST CARDINAL SOLAR GATE — Conjunct Natal Sun at 20°38' Gemini (1°13' orb).",
    agrippaVirtue: "Makes one honored and exalted before nobles, heals toothache and vital exhaustion, confers curiosity and high sapience.",
    roleInFinalTalisman: "Anchored at the East Cardinal Plate (2814, 1500) to illuminate the user's consciousness and command recognition.",
  } as any,
  {
    name: "Aldebaran (Alpha Tauri — Royal Star)",
    position: "9°47' Gemini",
    eclipticDeg: 69.78,
    planetaryNature: "Mars / Venus",
    stone: "Ruby / Carbuncle",
    herb: "Milk Thistle / Motherwort",
    svgDegreeAngle: 69.78,
    natalLink: "Approaching Natal Sun (20°38' Gemini) and departing Natal Venus (1°06' Gemini) in the 1st/2nd Decan of Gemini.",
    agrippaVirtue: "Increases riches, brings great honors, and magnetizes royal patronage and material treasury.",
    roleInFinalTalisman: "Couples with Wealth, Love, and Road Opening talismans to draw tangible gold and high-status alliances.",
  },
  {
    name: "Procyon (Alpha Canis Minoris)",
    position: "25°47' Cancer",
    eclipticDeg: 115.78,
    planetaryNature: "Mercury / Mars",
    stone: "Agate",
    herb: "Water Buttercup / Marigold",
    svgDegreeAngle: 115.78,
    natalLink: "Companion star to Sirius in the Natal Cancer sector (Mercury/Mars zone).",
    agrippaVirtue: "Grants favor of the gods, spirits, and humans; gives power against witchcraft and preserves health.",
    roleInFinalTalisman: "Acts as the agile Mercurial herald ('Before the Dog') that opens the road ahead of the Sirius main current.",
  },
  {
    name: "Antares (Alpha Scorpii — Royal Star)",
    position: "9°46' Sagittarius",
    eclipticDeg: 249.77,
    planetaryNature: "Mars / Jupiter",
    stone: "Sardonyx / Amethyst",
    herb: "Birthwort / Saffron",
    svgDegreeAngle: 249.77,
    natalLink: "Co-present in Sagittarius with Natal Saturn (17°39'R), Natal Moon (24°07'), and Natal Uranus (24°54'R).",
    agrippaVirtue: "Gives understanding, memory, courage, protection against evil spirits, and victory in strategic intensity.",
    roleInFinalTalisman: "Feeds the West Cardinal Oya/Moon-Uranus plate with chthonic courage and strategic invulnerability.",
  },
  {
    name: "Vega (Alpha Lyrae)",
    position: "15°19' Capricorn",
    eclipticDeg: 285.32,
    planetaryNature: "Venus / Mercury",
    stone: "Chrysolite",
    herb: "Winter Savory",
    svgDegreeAngle: 285.32,
    natalLink: "★★★ ASCENDANT STRUCTURAL STAR — Conjunct Natal Capricorn Ascendant at 19°50' Capricorn (4°31' orb).",
    agrippaVirtue: "Makes one magnanimous and proud, gives mastery over beasts and demons, and solidifies charismatic authority in the material world.",
    roleInFinalTalisman: "Seals the structural border of the talisman at the Capricorn Ascendant degree, ensuring charismatic command in physical encounters.",
  },
];

export function getApplicableBehenianStarsForSoi(archetype: IntentArchetype): BehenianStarEntry[] {
  // Always include the 3 core natal stars (Sirius, Capella, Vega) + the intent-specific star
  const coreNames = ["Sirius (Alpha Canis Majoris)", "Capella (Alpha Aurigae)", "Vega (Alpha Lyrae)"];
  const extraStarByArchetype: Record<string, string> = {
    "Road Opening": "Procyon (Alpha Canis Minoris)",
    Protection: "Antares (Alpha Scorpii — Royal Star)",
    Wealth: "Aldebaran (Alpha Tauri — Royal Star)",
    Knowledge: "Procyon (Alpha Canis Minoris)",
    Love: "Aldebaran (Alpha Tauri — Royal Star)",
    "War / Attack": "Antares (Alpha Scorpii — Royal Star)",
    Binding: "Antares (Alpha Scorpii — Royal Star)",
    Healing: "Procyon (Alpha Canis Minoris)",
    Destruction: "Antares (Alpha Scorpii — Royal Star)",
  };

  const extra = extraStarByArchetype[archetype.key] || "Procyon (Alpha Canis Minoris)";
  return APPLICABLE_BEHENIAN_STARS.filter((s) => coreNames.includes(s.name) || s.name === extra);
}

// ─── 6. SYSTEM EVOLUTION & OPERATIVE ENHANCEMENT PROTOCOL ("NEXT STEPS") ─────
export interface GrimoireEvolutionStep {
  phase: string;
  title: string;
  technicalMechanism: string;
  ritualAdvantage: string;
}

export const GRIMOIRE_EVOLUTION_ROADMAP: GrimoireEvolutionStep[] = [
  {
    phase: "Phase 01 · Dual-Kamea Nested Superposition",
    title: "Superimpose the Planetary Body Square (8V) with the Custom Statement of Intent Kamea (V_SOI)",
    technicalMechanism:
      "Inscribe the canonical Planetary Kamea on the obverse (front Layer 5) and engrave or print the custom Statement of Intent Elemental Kamea (MC = exact Hebrew Gematria of your SOI) on the reverse plate, joined by the central Aleph (𝔞) pin at (1500, 1500).",
    ritualAdvantage:
      "Prevents generic planetary dispersion: the 8V planetary square supplies the macrocosmic voltage while the custom SOI square acts as a precision lens that forces the energy exclusively into the stated intention.",
  },
  {
    phase: "Phase 02 · Behenian Stellar Ray Triangulation on Layer 2 (MATRIX)",
    title: "Plot Exact Ecliptic Vectors for Sirius (104.33°), Capella (81.85°), and Vega (285.32°)",
    technicalMechanism:
      "Embed all four applicable Behenian fixed star vectors onto the 3000×3000 px Layer 2 Matrix wheel alongside their Agrippa herbal/lapidary fluid condensers (Beryl, Sapphire, Chrysolite, Agate/Ruby).",
    ritualAdvantage:
      "Elevates the talisman from a purely planetary election to a Behenian stellar-natal engine, locking the user's fixed natal stars directly to the transiting sky.",
  },
  {
    phase: "Phase 03 · Quad-Spirit Retinue Circuitry (Logical + Abstract + Tri-Nodal)",
    title: "Bind the Logical Decan Spirit with the Abstract Transpersonal Weaver (Othey / Suchay)",
    technicalMechanism:
      "Pair the direct functional spirit (e.g., Muryell or Baall) with Stellas Daemonum multi-decan bridge spirits (Suchay bridging Gemini-Capricorn; Othey bridging Cancer-Sagittarius-Capricorn) along the inner text ring.",
    ritualAdvantage:
      "Solves the classic grimoire problem of 'isolated spirit jurisdiction' by stationing a multi-decan spirit that legally holds office across all three natal power zones simultaneously.",
  },
  {
    phase: "Phase 04 · Binaural Archéomètre Phoneme & Officer Gematria Intonation",
    title: "Chant the 8-Officer Hebrew Cipher Chain Over the Tonal Drone",
    technicalMechanism:
      "During the elected Planetary Hour, sound the Archéomètre musical tone while intoning the 8 Officer ranks (Usurper → High Overseer) generated from the Statement of Intent's exact gematria.",
    ritualAdvantage:
      "Unites acoustic frequency (Saint-Yves d'Alveydre), mathematical officer hierarchy (Nineveh Shadrach OEMS), and verbal Ase (Ifá/Esu) into a single consecration lock.",
  },
];

// ─── 7. SOI AI AUTONOMOUS HIDDEN-DATABASE NAVIGATOR ──────────────────────────
// The complete Master Grimoire Database (139 OEMS Entities, 77 Stellas Daemonum
// Spirits, 28 Lunar Mansions + Picatrix Images, 36 Decans, Four Armies Squares,
// and 16 Principal Odu) remains invisible in the UI and is autonomously
// navigated by the SOI AI based on the user's Statement of Intent.
export interface SoiAiDatabaseNavigationResult {
  totalRecordsScanned: {
    oemsEntities: number;
    stellasSpirits: number;
    lunarMansions: number;
    zodiacalDecans: number;
    abramelinSquares: number;
    principalOdu: number;
  };
  matchedOemsHierarchy: {
    planetaryBody: OemsCatalogEntity;
    zodiacalGateEntity: OemsCatalogEntity;
    harmonicGematriaMatch: OemsCatalogEntity;
  };
  matched77SpiritContributors: {
    spirit: StellasSpiritRecord;
    relevanceScore: number;
    aiReason: string;
  }[];
  selectedLunarMansion: LunarMansionRecord;
  selectedDecan: DecanRecord;
  selectedAbramelinSquare: FourArmyRecord;
  selectedOdu: OduRecord;
}

export function navigateHiddenDatabaseForSoi(
  statement: string,
  archetype: IntentArchetype,
  soiGematriaV: number
): SoiAiDatabaseNavigationResult {
  const lower = statement.toLowerCase();
  const tokens = lower
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);

  // 1. Traverse 139 OEMS Entities
  const planetaryBody =
    OEMS_FULL_DATABASE.find(
      (e) => e.isPlanetaryBody && e.planet.toLowerCase() === archetype.planet.toLowerCase()
    ) || OEMS_FULL_DATABASE[0];

  const zodiacalGateEntity =
    OEMS_FULL_DATABASE.find(
      (e) =>
        !e.isPlanetaryBody &&
        e.planet.toLowerCase() === archetype.planet.toLowerCase() &&
        Boolean(e.natalResonance)
    ) ||
    OEMS_FULL_DATABASE.find((e) => e.name === "Mathravash") ||
    OEMS_FULL_DATABASE[0];

  const harmonicGematriaMatch =
    [...OEMS_FULL_DATABASE].sort(
      (a, b) => Math.abs(a.value - soiGematriaV) - Math.abs(b.value - soiGematriaV)
    )[0] || OEMS_FULL_DATABASE[0];

  // 2. Traverse all 77 Stellas Daemonum Spirits and rank contributors
  const scoredSpirits = SPIRITS_77_DATABASE.map((sp) => {
    let score = 50;
    const reasons: string[] = [];

    if (sp.planets.some((p) => p.toLowerCase().includes(archetype.planet.toLowerCase()))) {
      score += 22;
      reasons.push(`Shares ${archetype.planet} planetary jurisdiction`);
    }
    if (sp.isSiriusAxis) {
      score += 18;
      reasons.push("Anchored on the Natal Sirius Gate (Cancer 14°20')");
    }
    if (sp.isNatalResonant) {
      score += 12;
      reasons.push("Resonates with Fixed Natal Chart placements");
    }

    const powerText = `${sp.powers} ${sp.zodiac} ${sp.decan} ${sp.fixedStars.join(" ")}`.toLowerCase();
    const matchedWords = tokens.filter((t) => powerText.includes(t));
    if (matchedWords.length > 0) {
      score += Math.min(28, matchedWords.length * 9);
      reasons.push(`Direct keyword match on [${matchedWords.slice(0, 3).join(", ")}]`);
    }

    if (sp.name.toUpperCase() === archetype.stellaSpirit.name.toUpperCase()) {
      score += 25;
      reasons.push(`Primary sovereign specialist for ${archetype.key}`);
    }

    return {
      spirit: sp,
      relevanceScore: Math.min(99, score),
      aiReason:
        reasons.join(" · ") ||
        `Selected from the ${sp.quarter} Quarter (${sp.quarterKing}) for ${sp.powers}`,
    };
  }).sort((a, b) => b.relevanceScore - a.relevanceScore);

  // 3. Traverse 28 Lunar Mansions + Picatrix Images
  const mansionByArchetype: Record<string, number> = {
    "Road Opening": 7, // Al-Dhira (Gemini/Cancer Sirius approach)
    Protection: 22, // Sa'd al-Dhabih (Capricorn Ascendant)
    Wealth: 4, // Al-Dabaran (Royal Treasury)
    Knowledge: 6, // Al-Han'ah (Gemini/Sirius Gate)
    Love: 6, // Al-Han'ah (Love & Concord)
    "War / Attack": 1, // Al-Sharatain (Aries Spearhead)
    Binding: 23, // Sa'd Bula (Capricorn Binding)
    Healing: 7, // Al-Dhira (Gemini Solar Vitality)
    Destruction: 19, // Al-Shaulah (Sagittarius Oya Sting)
  };
  const targetMansionNum = mansionByArchetype[archetype.key] || 6;
  const selectedLunarMansion =
    LUNAR_MANSIONS_28_DB.find((m) => m.num === targetMansionNum) || LUNAR_MANSIONS_28_DB[5];

  // 4. Traverse 36 Zodiacal Decans
  const selectedDecan =
    DECANS_36_DATABASE.find(
      (d) =>
        d.chaldeanRuler.toLowerCase() === archetype.planet.toLowerCase() && d.natal
    ) ||
    DECANS_36_DATABASE.find((d) => d.key === "Cancer 1") ||
    DECANS_36_DATABASE[0];

  // 5. Traverse Four Armies Abramelin Word Squares
  const selectedAbramelinSquare =
    FOUR_ARMIES_DB.find((army) =>
      army.abramelinSquares.some((sq) => sq.name === archetype.abramelinName)
    ) || FOUR_ARMIES_DB[0];

  // 6. Traverse 16 Principal Odu
  const selectedOdu =
    ODU_16_DATABASE.find((o) =>
      archetype.oduPrimary.toLowerCase().includes(o.name.split(" ")[0].toLowerCase())
    ) || ODU_16_DATABASE[0];

  return {
    totalRecordsScanned: {
      oemsEntities: OEMS_FULL_DATABASE.length,
      stellasSpirits: SPIRITS_77_DATABASE.length,
      lunarMansions: LUNAR_MANSIONS_28_DB.length,
      zodiacalDecans: DECANS_36_DATABASE.length,
      abramelinSquares: FOUR_ARMIES_DB.reduce((acc, a) => acc + a.abramelinSquares.length, 0),
      principalOdu: ODU_16_DATABASE.length,
    },
    matchedOemsHierarchy: {
      planetaryBody,
      zodiacalGateEntity,
      harmonicGematriaMatch,
    },
    matched77SpiritContributors: scoredSpirits.slice(0, 6),
    selectedLunarMansion,
    selectedDecan,
    selectedAbramelinSquare,
    selectedOdu,
  };
}
