// ─── LIVING CROSSROADS | 22-TABLE AIRTABLE RELATIONAL ARCHITECTURE & RUNTIME COMPILER ───
import { IntentArchetype, EvaluatedElectionDay, PLANET_CORRESPONDENCES } from "./grimoireData";
import {
  SoiGematriaBreakdown,
  ExplainedOfficerRank,
  SquareSelectionRecommendation,
  SpiritRetinueMember,
  BehenianStarEntry,
} from "./soiSynthesisEngine";
import { AestheticMode, AESTHETIC_SOLUTIONS } from "../components/TalismanVectorCanvas";

export interface AirtableKpiSummary {
  totalTables: number;
  totalRecords: number;
  activeElectionRules: number;
  openQualityIssues: number;
  coreReferenceTabs: number;
  relationalGraphLinks: number;
  systemStatus: string;
}

export const LIVING_CROSSROADS_KPIS: AirtableKpiSummary = {
  totalTables: 22,
  totalRecords: 1371,
  activeElectionRules: 7,
  openQualityIssues: 11,
  coreReferenceTabs: 12,
  relationalGraphLinks: 369,
  systemStatus: "Synchronized & Audited",
};

export interface AirtableTableInventoryRow {
  tableName: string;
  category: string;
  recordCount: number;
  primaryField: string;
  schemaFields: string[];
  backupDestination: string;
  backupStatus: string;
  isRuntimeTable?: boolean;
}

export const AIRTABLE_22_TABLES: AirtableTableInventoryRow[] = [
  {
    tableName: "Sources",
    category: "Reference / Bibliography",
    recordCount: 15,
    primaryField: "source_key",
    schemaFields: ["source_key", "title", "tradition", "author", "edition", "url", "license", "source_type", "notes"],
    backupDestination: "Sources",
    backupStatus: "Full Backup (15 records)",
  },
  {
    tableName: "Planets",
    category: "Core Astrological",
    recordCount: 7,
    primaryField: "planet_key",
    schemaFields: ["planet_key", "name", "nature_score", "day_of_week", "metal", "primary_color", "notes"],
    backupDestination: "Planets",
    backupStatus: "Full Backup (7 records)",
  },
  {
    tableName: "Orishas",
    category: "ATR / Afro-Caribbean",
    recordCount: 2,
    primaryField: "orisha_key",
    schemaFields: ["orisha_key", "name", "alternate_names", "domain", "traditional_context", "notes"],
    backupDestination: "Orishas",
    backupStatus: "Full Backup (2 records)",
  },
  {
    tableName: "Spirits",
    category: "Esoteric Catalog",
    recordCount: 253,
    primaryField: "spirit_key",
    schemaFields: [
      "spirit_key",
      "name",
      "hierarchy",
      "rank",
      "description",
      "notes",
      "astrological_rulership",
      "zodiac_correspondence",
      "powers_offices",
      "alternate_names",
      "grimoire_citations",
      "source_review_status",
    ],
    backupDestination: "Spirits & Master Spirits Sample",
    backupStatus: "Master Sample & Stats",
  },
  {
    tableName: "Stars",
    category: "Fixed Stars",
    recordCount: 12,
    primaryField: "star_key",
    schemaFields: ["star_key", "name", "longitude_epoch", "epoch", "keywords", "notes"],
    backupDestination: "Stars",
    backupStatus: "Full Backup (12 records)",
  },
  {
    tableName: "Elements",
    category: "Classical Cosmology",
    recordCount: 4,
    primaryField: "element_key",
    schemaFields: ["element_key", "name", "quality", "colors", "notes"],
    backupDestination: "Elements",
    backupStatus: "Full Backup (4 records)",
  },
  {
    tableName: "Symbols",
    category: "Symbolic Geometry",
    recordCount: 152,
    primaryField: "symbol_key",
    schemaFields: ["symbol_key", "name", "symbol_type", "svg_asset", "geometry_spec", "notes"],
    backupDestination: "Overview / Archeometre Source",
    backupStatus: "Cataloged (Source Ref)",
  },
  {
    tableName: "Correspondences",
    category: "Relational Graph",
    recordCount: 369,
    primaryField: "correspondence_key",
    schemaFields: [
      "correspondence_key",
      "subject_type",
      "subject_key",
      "predicate",
      "object_type",
      "object_key",
      "literal_value",
      "source_key",
      "classification",
      "confidence",
      "review_status",
      "notes",
    ],
    backupDestination: "Overview / Graph Archive",
    backupStatus: "Cataloged & Audited",
  },
  {
    tableName: "IntentArchetypes",
    category: "Intent Framework",
    recordCount: 8,
    primaryField: "archetype_key",
    schemaFields: ["archetype_key", "name", "polarity", "keywords", "description", "rule_version"],
    backupDestination: "IntentArchetypes & Weights",
    backupStatus: "Full Backup (8 records)",
  },
  {
    tableName: "ArchetypeWeights",
    category: "Intent Framework",
    recordCount: 8,
    primaryField: "weight_key",
    schemaFields: ["weight_key", "archetype_key", "target_type", "target_key", "weight", "rationale", "source_key"],
    backupDestination: "IntentArchetypes & Weights",
    backupStatus: "Full Backup (8 records)",
  },
  {
    tableName: "NatalProfiles",
    category: "Astrological Profile",
    recordCount: 1,
    primaryField: "profile_key",
    schemaFields: [
      "profile_key",
      "display_name",
      "birth_datetime_utc",
      "birth_location",
      "timezone",
      "zodiac",
      "house_system",
      "private",
    ],
    backupDestination: "NatalProfile & Placements",
    backupStatus: "Full Backup (1 record)",
  },
  {
    tableName: "NatalPlacements",
    category: "Astrological Profile",
    recordCount: 13,
    primaryField: "placement_key",
    schemaFields: ["placement_key", "profile_key", "body", "longitude", "latitude", "retrograde", "house", "source"],
    backupDestination: "NatalProfile & Placements",
    backupStatus: "Full Backup (13 records)",
  },
  {
    tableName: "ElectionRules",
    category: "Electional Engine",
    recordCount: 47,
    primaryField: "rule_key",
    schemaFields: [
      "rule_key",
      "name",
      "rule_type",
      "planet",
      "aspect",
      "orb_deg",
      "multiplier",
      "weight",
      "enabled",
      "version",
      "source_key",
    ],
    backupDestination: "ElectionRules",
    backupStatus: "Full Backup (47 records)",
  },
  {
    tableName: "Elections",
    category: "Computed Elections",
    recordCount: 0,
    primaryField: "election_key",
    schemaFields: [
      "election_key",
      "profile_key",
      "archetype_key",
      "datetime_utc",
      "timezone",
      "latitude",
      "longitude",
      "score",
      "ephemeris_version",
      "rule_version",
      "calculation_json",
      "status",
    ],
    backupDestination: "Overview / Runtime",
    backupStatus: "Populated Live by Grimoire Engine",
    isRuntimeTable: true,
  },
  {
    tableName: "Talismans",
    category: "Talismanic Engine",
    recordCount: 0,
    primaryField: "talisman_key",
    schemaFields: [
      "talisman_key",
      "election_key",
      "archetype_key",
      "title",
      "intent_text",
      "seed",
      "design_json",
      "svg_url",
      "created_at",
      "status",
    ],
    backupDestination: "Overview / Runtime",
    backupStatus: "Populated Live by Grimoire Engine",
    isRuntimeTable: true,
  },
  {
    tableName: "RitualSteps",
    category: "Consecration Rituals",
    recordCount: 0,
    primaryField: "step_key",
    schemaFields: [
      "step_key",
      "talisman_key",
      "sequence",
      "title",
      "required",
      "completed_at",
      "verification_notes",
    ],
    backupDestination: "Overview / Runtime",
    backupStatus: "Populated Live by Grimoire Engine",
    isRuntimeTable: true,
  },
  {
    tableName: "SyncLog",
    category: "System Audit",
    recordCount: 2,
    primaryField: "sync_key",
    schemaFields: ["sync_key", "entity_type", "entity_key", "source_hash", "synced_at", "status", "error"],
    backupDestination: "Data Quality & SyncLog",
    backupStatus: "Full Backup (2 records)",
  },
  {
    tableName: "Master Spirits",
    category: "Canonical Directory",
    recordCount: 260,
    primaryField: "master_key",
    schemaFields: [
      "canonical_name",
      "master_key",
      "entity_class",
      "tradition",
      "hierarchy",
      "rank",
      "aliases",
      "powers_offices",
      "astrological_rulership",
      "zodiac_correspondence",
      "source_citations",
      "source_record_id",
      "review_status",
      "notes",
      "canonical_id",
    ],
    backupDestination: "Spirits & Master Spirits Sample",
    backupStatus: "Master Sample & Stats (260 records)",
  },
  {
    tableName: "Spirit Identity Reconciliation",
    category: "Entity Resolution",
    recordCount: 9,
    primaryField: "case_key",
    schemaFields: ["case_key", "name_a", "name_b", "relationship", "decision", "evidence", "review_status"],
    backupDestination: "Spirit Identity Reconciliation",
    backupStatus: "Full Backup (9 records)",
  },
  {
    tableName: "Data Quality Issues",
    category: "Quality Audit",
    recordCount: 14,
    primaryField: "issue_key",
    schemaFields: ["issue_key", "severity", "table_name", "finding", "recommended_action", "status", "evidence_count"],
    backupDestination: "Data Quality & SyncLog",
    backupStatus: "Full Backup (14 records)",
  },
  {
    tableName: "Agent activity log",
    category: "System Audit",
    recordCount: 103,
    primaryField: "Summary",
    schemaFields: ["Summary", "Event type", "Detail", "Outcome", "Status", "Session ID", "Target table", "Target record URL"],
    backupDestination: "Overview / System",
    backupStatus: "Logged (103 records)",
  },
  {
    tableName: "Automation Review Queue",
    category: "System Workflow",
    recordCount: 92,
    primaryField: "Task",
    schemaFields: ["Task", "Dedup key", "Workflow", "Approval status", "Evidence", "Target record URL", "Proposed action", "Source record ID"],
    backupDestination: "Overview / System",
    backupStatus: "Logged (92 records)",
  },
];

// ─── SPIRIT IDENTITY RECONCILIATION (9 CANONICAL ENTITY RESOLUTION CASES) ───
export interface SpiritReconciliationCase {
  case_key: string;
  name_a: string;
  name_b: string;
  relationship: string;
  decision: "MERGED_CANONICAL" | "DISTINCT_ASPECTS" | "REGIONAL_COGNATE";
  evidence: string;
  review_status: "VERIFIED" | "AUDITED";
}

export const SPIRIT_RECONCILIATION_CASES: SpiritReconciliationCase[] = [
  {
    case_key: "SIR-001",
    name_a: "Balan / Balam (Goetia #51)",
    name_b: "Vaall / Ba'al (Book of Oberon / Stellas Daemonum)",
    relationship: "Solar-Mercurial Decan King cognate",
    decision: "MERGED_CANONICAL",
    evidence: "Stellas Daemonum pp. 280–284 demonstrates orthographical shift from Ba'al/Vaall to Balam across Folger V.b.26 and Reginald Scot.",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-002",
    name_a: "Nocoriel (Harleian MS 6483)",
    name_b: "Nachiel (Agrippa Intelligence of the Sun)",
    relationship: "Distinct Aerial vs. Solar Intelligence offices",
    decision: "DISTINCT_ASPECTS",
    evidence: "Nocoriel governs secret aerial pathways and locks under Oriens; Nachiel is the 6×6 Kamea Intelligence of Sol (65/111).",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-003",
    name_a: "Paimon (Goetia #9)",
    name_b: "Paymon (Liber Officiorum Spirituum / Oberon)",
    relationship: "Northwest / West Royal Sovereign",
    decision: "MERGED_CANONICAL",
    evidence: "Identical 200-legion royal dignity, camel mount, and planetary Venus/Sun-in-Gemini Capella resonance.",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-004",
    name_a: "Astaroth (Goetia #29)",
    name_b: "Ashtaroth / Astarte (Abramelin & Phoenician Matrix)",
    relationship: "Duke of Treasures & Past/Future Oracle",
    decision: "MERGED_CANONICAL",
    evidence: "Unified in Stellas Daemonum under Capella/Sirius axis and Abramelin Sub-Prince hierarchy.",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-005",
    name_a: "Foras / Forcas (Goetia #31)",
    name_b: "Furcas (Goetia #50)",
    relationship: "Mercurial President vs. Saturnian Knight",
    decision: "DISTINCT_ASPECTS",
    evidence: "Kept distinct in Master Spirits (260): Foras (#31, President, 29 legions, herbs/stones) vs. Furcas (#50, Knight, 20 legions).",
    review_status: "AUDITED",
  },
  {
    case_key: "SIR-006",
    name_a: "Bune / Bimé (Goetia #26)",
    name_b: "Bime (Pseudomonarchia Daemonum)",
    relationship: "Three-headed Solar/Venusian Duke of Wealth",
    decision: "MERGED_CANONICAL",
    evidence: "Canonicalized as BUNE_026 in Master Spirits; governs treasury accumulation and ancestral necromantic eloign.",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-007",
    name_a: "Vassago (Goetia #3)",
    name_b: "Usagoo (Folger Book of Magic V.b.26)",
    relationship: "Good-natured Prince of Aries 2nd Decan",
    decision: "MERGED_CANONICAL",
    evidence: "Direct phonetic transcription in Elizabethan Folger manuscript; rules discovery of hidden things and Natal Jupiter in Aries.",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-008",
    name_a: "Orias / Oriax (Goetia #59)",
    name_b: "Oriens (King of the East — Four Directional Kings)",
    relationship: "Distinct Stellar Marquis vs. Directional Sovereign",
    decision: "DISTINCT_ASPECTS",
    evidence: "Orias (#59) is a Marquis of the mansions and dignities; Oriens is the Eastern Aerial King (AMAYMON/ORIENS/PAIMON/EGYN).",
    review_status: "VERIFIED",
  },
  {
    case_key: "SIR-009",
    name_a: "Tiriel (Intelligence of Mercury — 260)",
    name_b: "Taphthartharath (Spirit of Mercury — 2080)",
    relationship: "Assiah Intelligence (V) vs. Planetary Spirit (8V)",
    decision: "DISTINCT_ASPECTS",
    evidence: "Nineveh Shadrach OEMS proves 2080 = 8 × 260 (Planetary Adjuster 8V vs. Sub-Entity V).",
    review_status: "VERIFIED",
  },
];

// ─── RUNTIME RECORD COMPILER FOR ELECTIONS, TALISMANS, RITUALSTEPS & CORRESPONDENCES ───
export interface CompiledAirtableRuntimePayload {
  electionRecord: {
    election_key: string;
    profile_key: string;
    archetype_key: string;
    datetime_utc: string;
    timezone: string;
    latitude: number;
    longitude: number;
    score: number;
    ephemeris_version: string;
    rule_version: string;
    calculation_json: string;
    status: string;
  };
  talismanRecord: {
    talisman_key: string;
    election_key: string;
    archetype_key: string;
    title: string;
    intent_text: string;
    seed: string;
    design_json: string;
    svg_url: string;
    created_at: string;
    status: string;
  };
  ritualStepRecords: {
    step_key: string;
    talisman_key: string;
    sequence: number;
    title: string;
    required: boolean;
    completed_at: string;
    verification_notes: string;
  }[];
  activeCorrespondenceTriples: {
    correspondence_key: string;
    subject_type: string;
    subject_key: string;
    predicate: string;
    object_type: string;
    object_key: string;
    literal_value: string;
    source_key: string;
    classification: string;
    confidence: string;
    review_status: string;
  }[];
}

export function compileAirtableRuntimePayload(params: {
  archetype: IntentArchetype;
  election: EvaluatedElectionDay;
  aesthetic: AestheticMode;
  statementOfIntent: string;
  soiGematria: SoiGematriaBreakdown;
  soiOfficers: ExplainedOfficerRank[];
  squareRec: SquareSelectionRecommendation;
  spiritRetinue: {
    logicalPrimary: SpiritRetinueMember;
    siriusGateAnchor: SpiritRetinueMember;
    abstractTranspersonal: SpiritRetinueMember;
    triNodalWeaver: SpiritRetinueMember;
  };
  behenianStars: BehenianStarEntry[];
  exportFilename: string;
}): CompiledAirtableRuntimePayload {
  const {
    archetype,
    election,
    aesthetic,
    statementOfIntent,
    soiGematria,
    soiOfficers,
    squareRec,
    spiritRetinue,
    behenianStars,
    exportFilename,
  } = params;

  const planetCorr = PLANET_CORRESPONDENCES[archetype.planet] || PLANET_CORRESPONDENCES.Mercury;
  const dateCompact = election.dateISO.replace(/-/g, "");
  const archSlug = archetype.key.toUpperCase().replace(/[^A-Z0-9]/g, "_");
  const electionKey = `ELEC_${dateCompact}_${archSlug}_${election.recommendedHourCode.toUpperCase()}`;
  const talismanKey = `TAL_${dateCompact}_${archSlug}_V${soiGematria.totalGematriaV}`;
  const solutionMeta = AESTHETIC_SOLUTIONS[aesthetic];

  const electionRecord = {
    election_key: electionKey,
    profile_key: "NATAL_LIVING_CROSSROADS_01",
    archetype_key: `ARCH_${archSlug}`,
    datetime_utc: `${election.dateISO}T12:00:00Z`,
    timezone: "America/Los_Angeles",
    latitude: 34.0522,
    longitude: -118.2437,
    score: election.dailyScore,
    ephemeris_version: "SWISSEPH_2026.11_VERIFIED",
    rule_version: "LCG_ELECTION_RULES_V2.4 (47_RULES)",
    calculation_json: JSON.stringify({
      mode: election.mode,
      classification: election.classification,
      planetaryDay: election.dayOfWeek,
      dayRuler: election.planetaryDayRuler,
      planetaryHour: election.recommendedHourDisplay,
      topNatalActivation: election.topNatalActivation,
      aspectsCount: election.aspects.length,
    }),
    status: "LOCKED_FOR_CONSTRUCTION",
  };

  const talismanRecord = {
    talisman_key: talismanKey,
    election_key: electionKey,
    archetype_key: `ARCH_${archSlug}`,
    title: `${archetype.key} Talisman — ${solutionMeta.perspectiveTitle}`,
    intent_text: statementOfIntent,
    seed: `V_SOI:${soiGematria.totalGematriaV}|OVERSEER:${soiOfficers[7]?.number}|ODU:${archetype.oduPrimary}`,
    design_json: JSON.stringify({
      canvas: "3000x3000px_300DPI",
      solution: solutionMeta.solutionNumber,
      aestheticMode: aesthetic,
      perspectiveTitle: solutionMeta.perspectiveTitle,
      primarySeal: archetype.sealGeometry,
      secondarySeal: archetype.secondaryGeometry,
      planetarySquare: `${planetCorr.kameaSize}x${planetCorr.kameaSize}_${planetCorr.hebrewName}`,
      elementalVariant: squareRec.recommendedElementalVariant.element,
      oemsNatalGate: squareRec.recommendedOemsZodiacEntity.name,
      spirits: [
        spiritRetinue.logicalPrimary.name,
        spiritRetinue.siriusGateAnchor.name,
        spiritRetinue.abstractTranspersonal.name,
        spiritRetinue.triNodalWeaver.name,
      ],
      behenianStars: behenianStars.map((s) => s.name),
    }),
    svg_url: `/exports/${exportFilename}`,
    created_at: new Date().toISOString(),
    status: "CONSECRATION_READY",
  };

  const ritualStepRecords = [
    {
      step_key: `${talismanKey}_STEP_01`,
      talisman_key: talismanKey,
      sequence: 1,
      title: `Crossroads Opening & ${archetype.orisha} Libation (${archetype.oduPrimary})`,
      required: true,
      completed_at: "",
      verification_notes: `Mark Odu ${archetype.oduPrimary} in iyerosun/camwood powder; open the Four Fixed Natal Cardinal Gates (N.Node Aries 8°48', Sirius Cancer 14°20', Capella Gemini 20°38', Moon/Uranus Sag 24°07').`,
    },
    {
      step_key: `${talismanKey}_STEP_02`,
      talisman_key: talismanKey,
      sequence: 2,
      title: `3000×3000 px Plate Inscription (${solutionMeta.perspectiveTitle})`,
      required: true,
      completed_at: "",
      verification_notes: `Inscribe the ${planetCorr.kameaSize}×${planetCorr.kameaSize} ${squareRec.recommendedElementalVariant.element} Kamea of ${planetCorr.hebrewName} and "${archetype.abramelinName}" word square during ${election.recommendedHourDisplay} on ${election.displayDate}.`,
    },
    {
      step_key: `${talismanKey}_STEP_03`,
      talisman_key: talismanKey,
      sequence: 3,
      title: `OEMS 8-Officer & Statement Adjuster (V_SOI = ${soiGematria.totalGematriaV}) Invocation`,
      required: true,
      completed_at: "",
      verification_notes: `Vibrate Atziluth Divine Name (${planetCorr.atziluthDivineName}), Briah Archangel (${planetCorr.briahArchangel} = ${planetCorr.briahValue}), Adjuster (${soiOfficers[3]?.number}), and High Overseer (${soiOfficers[7]?.number}).`,
    },
    {
      step_key: `${talismanKey}_STEP_04`,
      talisman_key: talismanKey,
      sequence: 4,
      title: `4-Spirit Council & Behenian Fixed Star Suffumigation`,
      required: true,
      completed_at: "",
      verification_notes: `Suffumigate with ${behenianStars.map((s) => `${s.herb} (${s.name})`).join(" + ")}; intone Archéomètre Phoneme "${planetCorr.phoneme}" on Tone ${planetCorr.tone} to seal ${spiritRetinue.logicalPrimary.name} and ${spiritRetinue.siriusGateAnchor.name}.`,
    },
  ];

  const activeCorrespondenceTriples = [
    {
      correspondence_key: `CORR_${archSlug}_PLANET`,
      subject_type: "IntentArchetype",
      subject_key: `ARCH_${archSlug}`,
      predicate: "RULED_BY_PLANET",
      object_type: "Planet",
      object_key: `PLANET_${archetype.planet.toUpperCase()}`,
      literal_value: `${archetype.planet} (${planetCorr.hebrewName}, V=${planetCorr.oemsValue}, 8V=${planetCorr.oemsAdjuster8V})`,
      source_key: "SRC_OEMS_SHADRACH",
      classification: "CANONICAL",
      confidence: "1.00",
      review_status: "AUDITED",
    },
    {
      correspondence_key: `CORR_${archSlug}_ORISHA`,
      subject_type: "IntentArchetype",
      subject_key: `ARCH_${archSlug}`,
      predicate: "ALIGNED_WITH_ORISHA",
      object_type: "Orisha",
      object_key: `ORISHA_${archetype.orisha.toUpperCase().replace(/[^A-Z]/g, "_")}`,
      literal_value: `${archetype.orisha} · Odu ${archetype.oduPrimary}`,
      source_key: "SRC_LCG_ATR_MATRIX",
      classification: "SYNCRETIC_BRIDGE",
      confidence: "0.98",
      review_status: "AUDITED",
    },
    {
      correspondence_key: `CORR_${archSlug}_SPIRIT_PRIMARY`,
      subject_type: "Talisman",
      subject_key: talismanKey,
      predicate: "COMMANDED_BY_SPIRIT",
      object_type: "MasterSpirit",
      object_key: `MS_${spiritRetinue.logicalPrimary.name.toUpperCase().replace(/[^A-Z]/g, "_")}`,
      literal_value: `${spiritRetinue.logicalPrimary.name} (${spiritRetinue.logicalPrimary.rank})`,
      source_key: "SRC_STELLAS_DAEMONUM",
      classification: "CANONICAL",
      confidence: "0.96",
      review_status: "VERIFIED",
    },
    {
      correspondence_key: `CORR_${archSlug}_STAR_SIRIUS`,
      subject_type: "NatalPlacement",
      subject_key: "NATAL_MERC_MARS_CANCER_14",
      predicate: "CONJUNCT_FIXED_STAR",
      object_type: "Star",
      object_key: "STAR_SIRIUS_CAN_14_20",
      literal_value: `Sirius (14°20' Cancer) · Beryl · Savine Juniper`,
      source_key: "SRC_AGRIPPA_OP3",
      classification: "ASTRONOMICAL_EXACT",
      confidence: "1.00",
      review_status: "AUDITED",
    },
  ];

  return {
    electionRecord,
    talismanRecord,
    ritualStepRecords,
    activeCorrespondenceTriples,
  };
}
