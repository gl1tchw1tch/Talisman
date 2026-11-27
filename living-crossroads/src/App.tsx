import React, { useState, useMemo, useRef } from "react";
import {
  PLANET_CORRESPONDENCES,
  INTENT_ARCHETYPES,
  IntentArchetype,
  evaluateThreeMonthEphemeris,
  selectTopThreeElections,
} from "./data/grimoireData";
import {
  TalismanVectorCanvas,
  AestheticMode,
  AESTHETIC_SOLUTIONS,
  LayerVisibility,
} from "./components/TalismanVectorCanvas";
import { AffinityDesignerBlueprint } from "./components/AffinityDesignerBlueprint";
import { SoiSynthesisPanel } from "./components/SoiSynthesisPanel";
import { TalismanCompleteImagePlate } from "./components/TalismanCompleteImagePlate";
import { VoiceSynthesisButton } from "./components/VoiceSynthesisButton";
import {
  computeSoiGematria,
  generateSoiOfficersWithExplanations,
  selectOptimalSquaresForSoi,
  selectSpiritRetinueForSoi,
  getApplicableBehenianStarsForSoi,
  navigateHiddenDatabaseForSoi,
} from "./data/soiSynthesisEngine";
import { exportConciseGrimoirePdf } from "./utils/exportGrimoirePdf";
import {
  Download,
  FileText,
  CheckCircle2,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";


interface AnalyzedIntentState {
  originalStatement: string;
  archetypeKey: string;
  primaryObjective: string;
  secondaryObjectives: string[];
  operativeKeywords: string[];
  planetaryNature: string;
  desirableElectionMode: "ENHANCE" | "OBSTRUCT";
  orishaCorrespondences: string[];
  geometricForm: string;
  ritualFunction: string;
  recommendedAesthetic: AestheticMode;
  aestheticJustification: string;
}

export default function App() {
  // Statement of Intent state
  const [intentInput, setIntentInput] = useState<string>(
    INTENT_ARCHETYPES["Road Opening"].exampleStatement
  );
  const [selectedPresetKey, setSelectedPresetKey] = useState<string>("Road Opening");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const defaultArchetype = INTENT_ARCHETYPES["Road Opening"];
  const [analyzedIntent, setAnalyzedIntent] = useState<AnalyzedIntentState>({
    originalStatement: defaultArchetype.exampleStatement,
    archetypeKey: "Road Opening",
    primaryObjective:
      "Dissolve all material and spiritual blockages to establish unhindered velocity across career, communications, and financial crossroads.",
    secondaryObjectives: [
      "Align personal initiative with Natal Mercury (13°45' Cancer) and Mars (14°15' Cancer) conjunct Sirius",
      "Activate the 1/4 MILON word square and 8×8 Mercury kamea of Tiriel (260)",
      "Secure threshold protection and persuasive authority under Esu Ogo",
    ],
    operativeKeywords: ["Crossroads", "Velocity", "Commerce", "Sirius Gate", "Unobstructed Passage"],
    planetaryNature: "Mercury",
    desirableElectionMode: "ENHANCE",
    orishaCorrespondences: ["Esu Ogo", "Eleggua", "Orunmila"],
    geometricForm: "Octagon",
    ritualFunction: defaultArchetype.ritualFunction,
    recommendedAesthetic: defaultArchetype.defaultAesthetic,
    aestheticJustification: defaultArchetype.aestheticNatalAnchor,
  });

  // Hidden 92-Day Ephemeris Database navigated automatically by the SOI AI
  const ephemerisDays = useMemo(() => {
    return evaluateThreeMonthEphemeris(new Date("2026-10-31T12:00:00Z"), 92);
  }, []);

  const currentArchetype: IntentArchetype =
    INTENT_ARCHETYPES[analyzedIntent.archetypeKey] || INTENT_ARCHETYPES["Road Opening"];

  const { candidates: topThreeCandidates, bestOverall: recommendedElection } = useMemo(() => {
    return selectTopThreeElections(ephemerisDays, currentArchetype);
  }, [ephemerisDays, currentArchetype]);

  const [selectedElectionISO, setSelectedElectionISO] = useState<string>("");
  const activeElection = useMemo(() => {
    if (selectedElectionISO) {
      const found = ephemerisDays.find((d) => d.dateISO === selectedElectionISO);
      if (found) return found;
    }
    return recommendedElection;
  }, [selectedElectionISO, ephemerisDays, recommendedElection]);

  // Vector Talisman & Aesthetic Perspective Solution state
  const [aestheticMode, setAestheticMode] = useState<AestheticMode>(
    analyzedIntent.recommendedAesthetic
  );
  const [visibleLayers, setVisibleLayers] = useState<LayerVisibility>({
    GROUND: true,
    MATRIX: true,
    CIRCLE: true,
    SEAL: true,
    SQUARE: true,
    TEXT: true,
    ACTIVATE: true,
  });
  const [useMagiScript, setUseMagiScript] = useState<boolean>(false);
  const [useHebrewKameaInSvg, setUseHebrewKameaInSvg] = useState<boolean>(false);
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({
    intentVerified: true,
    electionLocked: true,
    correspondenceCrossReferenced: true,
    sevenLayersPresent: true,
    cardinalActivatorsInscribed: true,
    oduEncoded: true,
  });

  const svgRef = useRef<SVGSVGElement | null>(null);

  // SOI AI Analysis + Autonomous Hidden-Database Navigation
  const handleAnalyzeIntent = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!intentInput.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/analyze-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statement: intentInput }),
      });

      if (res.ok) {
        const data = await res.json();
        const validKey = INTENT_ARCHETYPES[data.archetypeKey] ? data.archetypeKey : selectedPresetKey;
        const arch = INTENT_ARCHETYPES[validKey];
        const validAesthetic: AestheticMode = [
          "OCCULT MINIMALISM",
          "SURREAL MYSTICISM",
          "SOFT ASTRAL",
          "INFERNAL BAROQUE",
        ].includes(data.recommendedAesthetic)
          ? data.recommendedAesthetic
          : arch.defaultAesthetic;

        setAnalyzedIntent({
          originalStatement: intentInput,
          archetypeKey: validKey,
          primaryObjective: data.primaryObjective || arch.exampleStatement,
          secondaryObjectives:
            Array.isArray(data.secondaryObjectives) && data.secondaryObjectives.length > 0
              ? data.secondaryObjectives
              : [
                  `Channel ${arch.planet} through the ${arch.sealGeometry} seal and ${arch.abramelinName} square`,
                  `Align election window with Natal Sirius Gate (Cancer 14°20')`,
                ],
          operativeKeywords:
            Array.isArray(data.operativeKeywords) && data.operativeKeywords.length > 0
              ? data.operativeKeywords
              : [arch.key, arch.planet, arch.orisha, arch.abramelinName],
          planetaryNature: arch.planet,
          desirableElectionMode:
            data.desirableElectionMode === "OBSTRUCT" ? "OBSTRUCT" : arch.desirableMode,
          orishaCorrespondences:
            Array.isArray(data.orishaCorrespondences) && data.orishaCorrespondences.length > 0
              ? data.orishaCorrespondences
              : [arch.orisha],
          geometricForm: arch.sealGeometry,
          ritualFunction: data.ritualFunction || arch.ritualFunction,
          recommendedAesthetic: validAesthetic,
          aestheticJustification: data.aestheticJustification || arch.aestheticNatalAnchor,
        });
        setAestheticMode(validAesthetic);
        setSelectedElectionISO("");
      } else {
        throw new Error("Fallback to deterministic Grimoire parser");
      }
    } catch {
      const lower = intentInput.toLowerCase();
      let matchedKey = selectedPresetKey;
      if (lower.includes("protect") || lower.includes("ward") || lower.includes("shield") || lower.includes("defend")) {
        matchedKey = "Protection";
      } else if (lower.includes("money") || lower.includes("wealth") || lower.includes("financial") || lower.includes("income") || lower.includes("abundance")) {
        matchedKey = "Wealth";
      } else if (lower.includes("spirit") || lower.includes("psychic") || lower.includes("vision") || lower.includes("divination") || lower.includes("wisdom")) {
        matchedKey = "Knowledge";
      } else if (lower.includes("love") || lower.includes("attract") || lower.includes("reconcil") || lower.includes("heart")) {
        matchedKey = "Love";
      } else if (lower.includes("bind") || lower.includes("freeze") || lower.includes("stop") || lower.includes("arrest")) {
        matchedKey = "Binding";
      } else if (lower.includes("heal") || lower.includes("health") || lower.includes("vitality") || lower.includes("restore")) {
        matchedKey = "Healing";
      } else if (lower.includes("destroy") || lower.includes("sever") || lower.includes("banish") || lower.includes("curse")) {
        matchedKey = "Destruction";
      } else if (lower.includes("authority") || lower.includes("command") || lower.includes("victory") || lower.includes("war") || lower.includes("conquer")) {
        matchedKey = "War / Attack";
      } else if (lower.includes("road") || lower.includes("obstacle") || lower.includes("open") || lower.includes("communicat")) {
        matchedKey = "Road Opening";
      }

      const arch = INTENT_ARCHETYPES[matchedKey];
      const words = intentInput
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter((w) => w.length > 4)
        .slice(0, 5);

      setAnalyzedIntent({
        originalStatement: intentInput,
        archetypeKey: matchedKey,
        primaryObjective: `Manifest "${intentInput.slice(0, 110)}" through astrologically timed ${arch.planet} election and ${arch.sealGeometry} geometry.`,
        secondaryObjectives: [
          `Anchor ritual authority to Fixed Natal Sirius Conjunction (Mercury 13°45' & Mars 14°15' Cancer)`,
          `Activate ${arch.abramelinCode} (${arch.abramelinName}) and Odu ${arch.oduPrimary}`,
          `Establish harmonic resonance with ${arch.orisha} and ${arch.stellaSpirit.name}`,
        ],
        operativeKeywords: words.length >= 3 ? words : [arch.key, arch.planet, arch.orisha, arch.abramelinName],
        planetaryNature: arch.planet,
        desirableElectionMode: arch.desirableMode,
        orishaCorrespondences: [arch.orisha],
        geometricForm: arch.sealGeometry,
        ritualFunction: arch.ritualFunction,
        recommendedAesthetic: arch.defaultAesthetic,
        aestheticJustification: arch.aestheticNatalAnchor,
      });
      setAestheticMode(arch.defaultAesthetic);
      setSelectedElectionISO("");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectExample = (key: string) => {
    const arch = INTENT_ARCHETYPES[key];
    if (!arch) return;
    setSelectedPresetKey(key);
    setIntentInput(arch.exampleStatement);
    setAnalyzedIntent({
      originalStatement: arch.exampleStatement,
      archetypeKey: key,
      primaryObjective: arch.exampleStatement,
      secondaryObjectives: [
        `Anchor ritual authority to Fixed Natal Sirius Conjunction (Mercury 13°45' & Mars 14°15' Cancer)`,
        `Activate ${arch.abramelinCode} (${arch.abramelinName}) and Odu ${arch.oduPrimary}`,
        `Establish harmonic resonance with ${arch.orisha} and ${arch.stellaSpirit.name}`,
      ],
      operativeKeywords: [arch.key, arch.planet, arch.orisha, arch.abramelinName, "Sirius Gate"],
      planetaryNature: arch.planet,
      desirableElectionMode: arch.desirableMode,
      orishaCorrespondences: [arch.orisha],
      geometricForm: arch.sealGeometry,
      ritualFunction: arch.ritualFunction,
      recommendedAesthetic: arch.defaultAesthetic,
      aestheticJustification: arch.aestheticNatalAnchor,
    });
    setAestheticMode(arch.defaultAesthetic);
    setSelectedElectionISO("");
  };

  // Compute export filename strictly following YYYYMMDD_Planet_IntentSlug_PlanetaryHourCode.svg
  const exportFilename = useMemo(() => {
    const dateCompact = activeElection.dateISO.replace(/-/g, "");
    const intentSlug = currentArchetype.key.replace(/[^a-zA-Z0-9]/g, "");
    return `${dateCompact}_${currentArchetype.planet}_${intentSlug}_${activeElection.recommendedHourCode}.svg`;
  }, [activeElection, currentArchetype]);

  const handleExportSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svgRef.current);
    if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
      source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement("a");
    downloadLink.href = svgUrl;
    downloadLink.download = exportFilename;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(svgUrl);
  };

  const planetCorr = PLANET_CORRESPONDENCES[currentArchetype.planet] || PLANET_CORRESPONDENCES.Mercury;

  // Statement of Intent Gematria, SOI Officers, Best Squares, Spirit Retinue, Behenian Fixed Stars & Hidden-Database AI Navigation
  const soiGematria = useMemo(
    () => computeSoiGematria(analyzedIntent.originalStatement),
    [analyzedIntent.originalStatement]
  );
  const soiOfficers = useMemo(
    () =>
      generateSoiOfficersWithExplanations(
        soiGematria.totalGematriaV,
        planetCorr.kameaSize,
        currentArchetype
      ),
    [soiGematria.totalGematriaV, planetCorr.kameaSize, currentArchetype]
  );
  const squareRec = useMemo(
    () => selectOptimalSquaresForSoi(currentArchetype, soiGematria.totalGematriaV),
    [currentArchetype, soiGematria.totalGematriaV]
  );
  const spiritRetinue = useMemo(
    () => selectSpiritRetinueForSoi(currentArchetype),
    [currentArchetype]
  );
  const applicableBehenianStars = useMemo(
    () => getApplicableBehenianStarsForSoi(currentArchetype),
    [currentArchetype]
  );
  const aiDatabaseNav = useMemo(
    () =>
      navigateHiddenDatabaseForSoi(
        analyzedIntent.originalStatement,
        currentArchetype,
        soiGematria.totalGematriaV
      ),
    [analyzedIntent.originalStatement, currentArchetype, soiGematria.totalGematriaV]
  );

  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);

  const handleExportPdf = async () => {
    setIsExportingPdf(true);
    try {
      await exportConciseGrimoirePdf({
        originalStatement: analyzedIntent.originalStatement,
        primaryObjective: analyzedIntent.primaryObjective,
        secondaryObjectives: analyzedIntent.secondaryObjectives,
        operativeKeywords: analyzedIntent.operativeKeywords,
        ritualFunction: analyzedIntent.ritualFunction,
        archetype: currentArchetype,
        activeElection,
        topThreeCandidates,
        soiGematria,
        soiOfficers,
        squareRec,
        spiritRetinue,
        behenianStars: applicableBehenianStars,
        aiDatabaseNav,
        aestheticMode,
        exportFilename,
        svgElement: svgRef.current,
      });
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#070604] text-[#e8d5a8] flex flex-col">
      {/* ─── QUIET MANUSCRIPT HEADER (No Dashboard Stepper) ────────────────── */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-6 px-6 py-4 bg-[#070604]/95 border-b border-[#2a1e0d] backdrop-blur-sm">
        <div className="flex items-baseline gap-4">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-wider text-[#f0c060] whitespace-nowrap"
          >
            THE LIVING CROSSROADS GRIMOIRE
          </a>
          <span className="hidden md:inline text-xs font-mono-tabular text-[#8b7355]">
            SOI AI Autonomous Database Synthesis · {aiDatabaseNav.totalRecordsScanned.oemsEntities} OEMS · {aiDatabaseNav.totalRecordsScanned.stellasSpirits} Spirits · {aiDatabaseNav.totalRecordsScanned.lunarMansions} Mansions · {aiDatabaseNav.totalRecordsScanned.zodiacalDecans} Decans
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-[#d4a843] text-[#070604] hover:bg-[#f0c060] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{isExportingPdf ? "Compiling PDF..." : "Export Concise PDF"}</span>
          </button>
          <button
            type="button"
            onClick={handleExportSvg}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono-tabular border border-[#d4a843] bg-[#0f0b06] text-[#f0c060] hover:bg-[#16100a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG (3000px)</span>
          </button>
        </div>
      </header>


      {/* ─── ACTIVE SOI AI SYNTHESIS RIBBON ────────────────────────────────── */}
      <div className="bg-[#0f0b06] border-b border-[#2a1e0d] px-6 py-2.5">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-[#8b7355]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#d4a843] font-semibold">SOI AI Active Lock:</span>
            <span className="text-[#f0c060] font-semibold">{currentArchetype.key}</span>
            <span aria-hidden="true">·</span>
            <span>Kamea: {squareRec.recommendedPlanetarySquare.size}×{squareRec.recommendedPlanetarySquare.size} {currentArchetype.planet} ({squareRec.recommendedElementalVariant.element})</span>
            <span aria-hidden="true">·</span>
            <span>SOI Adjuster (V): <strong className="text-[#f0c060] font-mono-tabular">{soiGematria.totalGematriaV}</strong></span>
            <span aria-hidden="true">·</span>
            <span>Retinue: {spiritRetinue.logicalPrimary.name}, {spiritRetinue.siriusGateAnchor.name}, {spiritRetinue.abstractTranspersonal.name}, {spiritRetinue.triNodalWeaver.name}</span>
          </div>
          <div className="flex items-center gap-2 font-mono-tabular">
            <span>AI Election:</span>
            <span className="text-[#f0c060] font-semibold">{activeElection.displayDate}</span>
            <span aria-hidden="true">·</span>
            <span className={activeElection.dailyScore >= 0 ? "text-[#66cc33]" : "text-[#ff6633]"}>
              Score {activeElection.dailyScore >= 0 ? "+" : ""}
              {activeElection.dailyScore} ({activeElection.mode})
            </span>
          </div>
        </div>
      </div>

      {/* ─── CONTINUOUS SOI AI CODEX (No Manual Dashboard Tabs or Raw Tables) ─ */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-6 py-8 space-y-12">
        {/* ===================================================================
            I. STATEMENT OF INTENT AI CONSOLE & AUTONOMOUS ELECTION LOCK
           =================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Statement of Intent Input & Intention Streams */}
          <div className="lg:col-span-7 bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-6">
            <form onSubmit={handleAnalyzeIntent} className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#d4a843]">
                  Statement of Intent AI Navigator · Hidden Grimoire Database Query
                </span>
                <span className="text-xs font-mono-tabular text-[#8b7355]">
                  Natal Sirius Gate (Cancer 14°20&apos;)
                </span>
              </div>
              <label
                htmlFor="intent-statement"
                className="block font-display text-2xl text-[#f0c060]"
              >
                “What is the specific intention you want this talisman to accomplish?”
              </label>
              <p className="text-xs text-[#8b7355]">
                Enter your Statement of Intent below. The SOI AI automatically navigates the underlying Grimoire database (139 OEMS entities, 77 <em>Stellas Daemonum</em> spirits, 28 Lunar Mansions, 36 Decans, 15 Behenian Fixed Stars, Four Armies squares, 16 Odu, and the 92-Day Ephemeris) to synthesize your squares, 8 officers, spirit council, and 4 unique talisman solutions.
              </p>

              <textarea
                id="intent-statement"
                rows={3}
                value={intentInput}
                onChange={(e) => setIntentInput(e.target.value)}
                placeholder="State your specific talismanic intention..."
                className="w-full bg-[#070604] border border-[#3d2e14] focus:border-[#d4a843] focus:outline-none p-4 text-base text-[#e8d5a8] placeholder-[#6b5533]"
              />

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#d4a843] text-[#070604] hover:bg-[#f0c060] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isAnalyzing
                      ? "SOI AI Navigating Database..."
                      : "Synthesize via SOI AI"}
                  </span>
                </button>

                <VoiceSynthesisButton
                  text={`Statement of Intent registered: ${analyzedIntent.originalStatement}. Primary Objective: ${analyzedIntent.primaryObjective}. Planetary ruler: ${analyzedIntent.planetaryNature}. Orisha correspondence: ${analyzedIntent.orishaCorrespondences.join(", ")}. Geometric seal: ${analyzedIntent.geometricForm}.`}
                  label="Read SOI AI Synthesis"
                  voiceName="Kore"
                  stylePrompt="Measured, scholarly, esoteric chronicler"
                />
              </div>
            </form>

            {/* Quick Archetype Intention Streams */}
            <div className="pt-4 border-t border-[#2a1e0d] space-y-2.5">
              <div className="text-xs uppercase tracking-wider text-[#8b7355]">
                Or Load a Canonical Intention Stream for Instant AI Database Navigation:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {Object.values(INTENT_ARCHETYPES).map((arch) => {
                  const isSelected = analyzedIntent.archetypeKey === arch.key;
                  return (
                    <button
                      key={arch.key}
                      type="button"
                      onClick={() => handleSelectExample(arch.key)}
                      className={`text-left p-2.5 border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#16100a] border-[#d4a843] text-[#f0c060]"
                          : "bg-[#070604] border-[#2a1e0d] text-[#e8d5a8] hover:border-[#6b5533]"
                      }`}
                    >
                      <div className="font-display text-xs font-bold tracking-wide">
                        {arch.key}
                      </div>
                      <div className="text-[11px] text-[#8b7355] mt-0.5 truncate">
                        {arch.planet} · {arch.sealGeometry} · {arch.orisha}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: SOI AI Synthesized Intention & Autonomous Ephemeris Election Lock */}
          <div className="lg:col-span-5 bg-[#0f0b06] border border-[#d4a843]/60 p-6 space-y-5">
            <div className="border-b border-[#2a1e0d] pb-3">
              <span className="text-xs uppercase tracking-widest text-[#d4a843]">
                SOI AI Executive Lock · Intention &amp; Optimal Election
              </span>
              <h2 className="font-display text-xl font-bold text-[#f0c060] mt-0.5">
                {analyzedIntent.primaryObjective}
              </h2>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {analyzedIntent.operativeKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-[#070604] border border-[#2a1e0d] font-mono-tabular text-[#d4a843]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
              <p className="text-[#e8d5a8] leading-relaxed pt-1">
                <strong className="text-[#d4a843]">Operative Mechanism:</strong>{" "}
                {analyzedIntent.ritualFunction}
              </p>
            </div>

            {/* Top 3 Elections Autonomously Selected by the SOI AI from the Hidden 92-Day Ephemeris */}
            <div className="pt-3 border-t border-[#2a1e0d] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#d4a843] uppercase tracking-wider font-semibold">
                  AI-Selected Election Windows (From 92-Day Ephemeris)
                </span>
                <span className="font-mono-tabular text-[#8b7355]">
                  Mode: {analyzedIntent.desirableElectionMode}
                </span>
              </div>
              <div className="space-y-2">
                {topThreeCandidates.map((cand, idx) => {
                  const isCurrent = activeElection.dateISO === cand.dateISO;
                  return (
                    <button
                      key={cand.dateISO}
                      type="button"
                      onClick={() => setSelectedElectionISO(cand.dateISO)}
                      className={`w-full text-left p-3 border transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-[#16100a] border-[#d4a843]"
                          : "bg-[#070604] border-[#2a1e0d] hover:border-[#6b5533]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono-tabular">
                        <span className="font-bold text-[#f0c060]">
                          0{idx + 1}. {cand.displayDate} ({cand.dayOfWeek})
                        </span>
                        <span
                          className={
                            cand.dailyScore >= 0 ? "text-[#66cc33] font-bold" : "text-[#ff6633] font-bold"
                          }
                        >
                          {cand.dailyScore >= 0 ? "+" : ""}
                          {cand.dailyScore} · {cand.classification}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-tabular text-[#a8b4c0] mt-1">
                        {cand.recommendedHourDisplay}
                      </div>
                      <div className="text-[11px] text-[#8b7355] mt-0.5 truncate">
                        {cand.topNatalActivation}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            II. SOI AI DEEP DATABASE SYNTHESIS: SQUARES, 8 OFFICERS, 77 SPIRITS & FIXED STARS
           =================================================================== */}
        <SoiSynthesisPanel
          archetype={currentArchetype}
          soiGematria={soiGematria}
          soiOfficers={soiOfficers}
          squareRec={squareRec}
          spiritRetinue={spiritRetinue}
          behenianStars={applicableBehenianStars}
          aiDatabaseNav={aiDatabaseNav}
        />

        {/* ===================================================================
            III. 4 UNIQUE SOI PERSPECTIVE SOLUTIONS & 3000×3000 VECTOR ARCHITECT
           =================================================================== */}
        <section className="space-y-8">
          <div className="border-b border-[#2a1e0d] pb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#d4a843] mb-1">
                Four Diverse SOI Perspectives · 3000 × 3000 px Master Vector Architecture
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#f0c060]">
                Four Unique Talismanic Solutions for Your Statement of Intent
              </h2>
              <p className="text-xs text-[#8b7355] mt-1">
                Each aesthetic mode simplifies and spreads the talismanic elements across the 3000×3000 px field from a distinct esoteric perspective, presenting 1 of 4 unique structural solutions for your SOI.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setUseMagiScript(!useMagiScript)}
                className="px-3 py-2 text-xs border border-[#2a1e0d] bg-[#16100a] text-[#f0c060] cursor-pointer whitespace-nowrap"
              >
                Perimeter Script: {useMagiScript ? "✦ Alphabet of the Magi" : "Hebrew / Latin"}
              </button>
              <button
                type="button"
                onClick={() => setUseHebrewKameaInSvg(!useHebrewKameaInSvg)}
                className="px-3 py-2 text-xs border border-[#2a1e0d] bg-[#16100a] text-[#d4a843] cursor-pointer whitespace-nowrap"
              >
                Center Matrix: {useHebrewKameaInSvg ? `OEMS ${planetCorr.kameaSize}×${planetCorr.kameaSize} Kamea` : `Abramelin (${currentArchetype.abramelinName})`}
              </button>
              <button
                type="button"
                onClick={handleExportSvg}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#d4a843] text-[#070604] hover:bg-[#f0c060] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download {exportFilename}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive 3000×3000 px Vector Talisman Canvas */}
            <div className="lg:col-span-7 bg-[#0f0b06] border border-[#2a1e0d] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2a1e0d] pb-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#f0c060]">
                    {AESTHETIC_SOLUTIONS[aestheticMode].solutionNumber} — {AESTHETIC_SOLUTIONS[aestheticMode].perspectiveTitle}
                  </h3>
                  <p className="text-xs text-[#8b7355] font-mono-tabular">
                    {aestheticMode} · 3000 × 3000 px Vector Plate · {exportFilename}
                  </p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-[#66cc33]" />
              </div>

              <TalismanVectorCanvas
                archetype={currentArchetype}
                election={activeElection}
                aesthetic={aestheticMode}
                visibleLayers={visibleLayers}
                useMagiScript={useMagiScript}
                useHebrewKamea={useHebrewKameaInSvg}
                soiGematriaV={soiGematria.totalGematriaV}
                soiOfficers={soiOfficers}
                spiritRetinue={spiritRetinue}
                behenianStars={applicableBehenianStars}
                svgRef={svgRef}
              />
            </div>

            {/* Right: 4 Unique SOI Perspective Switcher & 7-Layer Inspector */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0f0b06] border border-[#2a1e0d] p-5 space-y-3">
                <div className="text-xs uppercase tracking-wider text-[#d4a843]">
                  Select 1 of 4 Unique SOI Perspective Solutions
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(
                    [
                      "OCCULT MINIMALISM",
                      "SURREAL MYSTICISM",
                      "SOFT ASTRAL",
                      "INFERNAL BAROQUE",
                    ] as AestheticMode[]
                  ).map((mode) => {
                    const sol = AESTHETIC_SOLUTIONS[mode];
                    const isSelected = aestheticMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAestheticMode(mode)}
                        className={`p-3 text-left border cursor-pointer transition-colors space-y-1 ${
                          isSelected
                            ? "border-[#d4a843] bg-[#19120a] text-[#f0c060]"
                            : "border-[#2a1e0d] bg-[#070604] text-[#8b7355] hover:text-[#e8d5a8]"
                        }`}
                      >
                        <div className="text-[10px] font-mono-tabular text-[#d4a843]">
                          {sol.solutionNumber}
                        </div>
                        <div className="text-xs font-display font-bold text-[#f0c060]">
                          {sol.perspectiveTitle}
                        </div>
                        <div className="text-[11px] font-mono-tabular text-[#a8b4c0]">
                          {mode}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="p-3 bg-[#070604] border border-[#2a1e0d] space-y-1.5 text-xs">
                  <div className="text-[#f0c060] font-semibold">
                    {AESTHETIC_SOLUTIONS[aestheticMode].solutionNumber}: {AESTHETIC_SOLUTIONS[aestheticMode].perspectiveTitle}
                  </div>
                  <p className="text-[#e8d5a8] leading-relaxed">
                    {AESTHETIC_SOLUTIONS[aestheticMode].howItViewsSoi}
                  </p>
                  <p className="text-[#8b7355] leading-relaxed">
                    <strong className="text-[#d4a843]">Spatial Spread:</strong>{" "}
                    {AESTHETIC_SOLUTIONS[aestheticMode].spatialStrategy}
                  </p>
                </div>
              </div>

              {/* Seven-Layer Construction Hierarchy Controls */}
              <div className="bg-[#0f0b06] border border-[#2a1e0d] p-5 space-y-3">
                <div className="text-xs uppercase tracking-wider text-[#d4a843]">
                  Seven-Layer Construction Hierarchy (Toggle Inspection)
                </div>
                <div className="space-y-1.5">
                  {(
                    [
                      { key: "GROUND", num: 1, desc: "3000×3000px Ground field + outer architectural frame" },
                      { key: "MATRIX", num: 2, desc: "Behenian Fixed Star vectors & celestial coordinates" },
                      { key: "CIRCLE", num: 3, desc: "Open-spaced containment rings & harmonic arcs" },
                      { key: "SEAL", num: 4, desc: `Primary ${currentArchetype.sealGeometry} + Secondary ${currentArchetype.secondaryGeometry}` },
                      { key: "SQUARE", num: 5, desc: `Central ${currentArchetype.abramelinName} / ${planetCorr.kameaSize}×${planetCorr.kameaSize} Kamea (V_SOI=${soiGematria.totalGematriaV})` },
                      { key: "TEXT", num: 6, desc: `Inscriptions in ${useMagiScript ? "Alphabet of the Magi" : "Cinzel / Hebrew"}` },
                      { key: "ACTIVATE", num: 7, desc: `4-Spirit Council + ${currentArchetype.oduPrimary} I/II binary glyphs` },
                    ] as { key: keyof LayerVisibility; num: number; desc: string }[]
                  ).map((layer) => {
                    const isOn = visibleLayers[layer.key];
                    return (
                      <div
                        key={layer.key}
                        onClick={() =>
                          setVisibleLayers((prev) => ({ ...prev, [layer.key]: !prev[layer.key] }))
                        }
                        className="flex items-center justify-between gap-3 p-2 bg-[#070604] border border-[#2a1e0d] hover:border-[#6b5533] cursor-pointer text-xs"
                      >
                        <div>
                          <span className="font-mono-tabular font-bold text-[#f0c060]">
                            L{layer.num} · {layer.key}:
                          </span>{" "}
                          <span className="text-[#8b7355]">{layer.desc}</span>
                        </div>
                        {isOn ? (
                          <Eye className="w-4 h-4 text-[#d4a843] shrink-0" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-[#6b5533] shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Affinity Designer 2 Construction Protocol */}
          <AffinityDesignerBlueprint
            archetype={currentArchetype}
            election={activeElection}
            aesthetic={aestheticMode}
            exportFilename={exportFilename}
            useMagiScript={useMagiScript}
            useHebrewKamea={useHebrewKameaInSvg}
          />
        </section>

        {/* ===================================================================
            IV. FINAL PAGE: COMPLETE CONSECRATED TALISMAN ARTIFACT IMAGE (PNG)
           =================================================================== */}
        <section id="complete-talisman-plate" className="space-y-8">
          <TalismanCompleteImagePlate
            archetype={currentArchetype}
            election={activeElection}
            aesthetic={aestheticMode}
            onSelectAesthetic={setAestheticMode}
            visibleLayers={visibleLayers}
            useMagiScript={useMagiScript}
            useHebrewKamea={useHebrewKameaInSvg}
            soiGematriaV={soiGematria.totalGematriaV}
            soiOfficers={soiOfficers}
            spiritRetinue={spiritRetinue}
            behenianStars={applicableBehenianStars}
            exportFilename={exportFilename}
          />

          {/* Final Consecration & Production Verification Checklist */}
          <div className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a1e0d] pb-3">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#d4a843]">
                  Concise 3-Page PDF Codex &amp; Consecration Seal
                </span>
                <h3 className="font-display text-lg font-bold text-[#f0c060]">
                  Export Complete Generated Grimoire PDF &amp; Ritual Checklist
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <VoiceSynthesisButton
                  text={`Living Crossroads Grimoire Final Consecration Dossier. Statement of Intent: ${analyzedIntent.originalStatement}, yielding Statement Gematria Adjuster V equals ${soiGematria.totalGematriaV} and High Overseer ${soiOfficers[7].number}. Astrological Election locked for ${activeElection.displayDate} during ${activeElection.recommendedHourDisplay}. Best Planetary Square is ${squareRec.recommendedPlanetarySquare.size} by ${squareRec.recommendedPlanetarySquare.size} ${squareRec.recommendedPlanetarySquare.planet}, OEMS Gate Entity ${squareRec.recommendedOemsZodiacEntity.name}, and Best Elemental Variant is ${squareRec.recommendedElementalVariant.element}. Spirit Council: Logical Primary ${spiritRetinue.logicalPrimary.name}, Sirius Gate ${spiritRetinue.siriusGateAnchor.name}, Abstract Operator ${spiritRetinue.abstractTranspersonal.name}, and Tri-Nodal Weaver ${spiritRetinue.triNodalWeaver.name}. Applicable Behenian Fixed Stars: ${applicableBehenianStars.map((s) => s.name).join(", ")}.`}
                  label="Synthesize Full Ritual Consecration (TTS)"
                  voiceName="Charon"
                />
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={isExportingPdf}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#d4a843] text-[#070604] hover:bg-[#f0c060] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  <span>
                    {isExportingPdf
                      ? "Compiling 3-Page Grimoire PDF..."
                      : `Export Concise Grimoire PDF (${exportFilename.replace(/\.svg$/i, "_GrimoireCodex.pdf")})`}
                  </span>
                </button>
              </div>
            </div>

            {/* 3-Page Concise PDF Manifest Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="p-3 bg-[#070604] border border-[#2a1e0d] text-xs space-y-1">
                <div className="font-mono-tabular font-bold text-[#d4a843]">
                  PDF PAGE 01 · INTENT, ELECTION &amp; SQUARES
                </div>
                <p className="text-[#8b7355]">
                  Statement of Intent, Gematria Cipher (V={soiGematria.totalGematriaV}), 92-Day Election Lock ({activeElection.displayDate}), Planetary &amp; Elemental Squares, and Custom SOI {squareRec.recommendedElementalVariant.element} Kamea Grid.
                </p>
              </div>
              <div className="p-3 bg-[#070604] border border-[#2a1e0d] text-xs space-y-1">
                <div className="font-mono-tabular font-bold text-[#d4a843]">
                  PDF PAGE 02 · 8 OFFICERS, 77 SPIRITS &amp; STARS
                </div>
                <p className="text-[#8b7355]">
                  Complete 8-Officer Hierarchy (Usurper to High Overseer), 4-Spirit Council + Top 77-Spirit AI Matches, Lunar Mansion ({aiDatabaseNav.selectedLunarMansion.name}), Decan, Odu, Behenian Stars &amp; Next Steps.
                </p>
              </div>
              <div className="p-3 bg-[#070604] border border-[#2a1e0d] text-xs space-y-1">
                <div className="font-mono-tabular font-bold text-[#d4a843]">
                  PDF PAGE 03 · TALISMAN PLATE &amp; 4 SOLUTIONS
                </div>
                <p className="text-[#8b7355]">
                  Embedded high-resolution Complete Consecrated Talisman Plate Image ({aestheticMode}), all 4 Unique SOI Perspective Solutions, and Ritual Consecration Seal.
                </p>
              </div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-2">
                <p className="text-[#e8d5a8] leading-relaxed">
                  <strong className="text-[#d4a843]">Activation Protocol:</strong>{" "}
                  {currentArchetype.activationProtocol}
                </p>
                <p className="text-[#8b7355] leading-relaxed">
                  <strong className="text-[#e8d5a8]">Consecration Timing:</strong>{" "}
                  {currentArchetype.consecrationNote}
                </p>
              </div>
              <div className="space-y-2">
                {[
                  { key: "intentVerified", label: "Statement of Intent Gematria (V_SOI) & 8 Officers verified by SOI AI" },
                  { key: "electionLocked", label: `Astrological Election locked (${activeElection.displayDate}, ${activeElection.recommendedHourCode})` },
                  { key: "correspondenceCrossReferenced", label: "OEMS 139-Entity Catalog, 77 Spirits, 28 Mansions & 36 Decans navigated by SOI AI" },
                  { key: "sevenLayersPresent", label: "4 Unique SOI Perspective Solutions & 7-Layer Vector Hierarchy complete" },
                  { key: "cardinalActivatorsInscribed", label: "Behenian Fixed Stars (Sirius, Capella, Vega) & Natal Activators inscribed" },
                  { key: "oduEncoded", label: `Odu ${currentArchetype.oduPrimary} binary I/II strokes & Complete Talisman Plate rendered` },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 text-xs text-[#e8d5a8] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={!!checklistState[item.key]}
                      onChange={() =>
                        setChecklistState((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                      }
                      className="accent-[#d4a843]"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#2a1e0d] bg-[#070604] px-6 py-4 mt-12">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-[#6b5533]">
          <span>The Living Crossroads Grimoire · SOI AI Autonomous Database Synthesis</span>
          <span className="font-mono-tabular">Fixed Natal Epoch: Gemini 20°38&apos; · Sirius Gate Cancer 14°20&apos; · Capricorn Asc 19°50&apos;</span>
        </div>
      </footer>
    </div>
  );
}
