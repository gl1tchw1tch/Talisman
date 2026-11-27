import React, { useState } from "react";
import { IntentArchetype, toHebrewNumber } from "../data/grimoireData";
import {
  SoiGematriaBreakdown,
  ExplainedOfficerRank,
  SquareSelectionRecommendation,
  SpiritRetinueMember,
  BehenianStarEntry,
  GRIMOIRE_EVOLUTION_ROADMAP,
  SoiAiDatabaseNavigationResult,
} from "../data/soiSynthesisEngine";
import { VoiceSynthesisButton } from "./VoiceSynthesisButton";
import { Grid, ShieldCheck } from "lucide-react";

interface SoiSynthesisPanelProps {
  archetype: IntentArchetype;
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
  aiDatabaseNav: SoiAiDatabaseNavigationResult;
}


const ELEMENT_STYLES: Record<"Fire" | "Earth" | "Air" | "Water", { bg: string; border: string; text: string }> = {
  Fire: { bg: "#1a0000", border: "#cc3300", text: "#ff6633" },
  Earth: { bg: "#000d00", border: "#336600", text: "#66cc33" },
  Air: { bg: "#00001a", border: "#003399", text: "#3366ff" },
  Water: { bg: "#00000d", border: "#003366", text: "#3399cc" },
};

export const SoiSynthesisPanel: React.FC<SoiSynthesisPanelProps> = ({
  archetype,
  soiGematria,
  soiOfficers,
  squareRec,
  spiritRetinue,
  behenianStars,
  aiDatabaseNav,
}) => {

  const [showHebrewSoiGrid, setShowHebrewSoiGrid] = useState(false);

  const bestElement = squareRec.recommendedElementalVariant.element;
  const elStyle = ELEMENT_STYLES[bestElement];

  const officerNarration = `Statement of Intent Officer Hierarchy for ${archetype.key}. Your Statement of Intent yields an exact Hebrew Gematria Adjuster V of ${soiGematria.totalGematriaV}. Best suited Planetary Square: ${squareRec.recommendedPlanetarySquare.size} by ${squareRec.recommendedPlanetarySquare.size} Kamea of ${squareRec.recommendedPlanetarySquare.planet} (${squareRec.recommendedPlanetarySquare.hebrewName}). Best suited Elemental Variant: ${bestElement} Square (${squareRec.recommendedElementalVariant.archangelLabel}). The Eight Officers generated for your Statement of Intent are: Usurper ${soiOfficers[0].number}, Guide ${soiOfficers[1].number}, Mystery ${soiOfficers[2].number}, Adjuster ${soiOfficers[3].number}, Leader ${soiOfficers[4].number}, Regulator ${soiOfficers[5].number}, General Governor ${soiOfficers[6].number}, and High Overseer ${soiOfficers[7].number}. Spirit Retinue assembled from Stellas Daemonum: Logical Primary ${spiritRetinue.logicalPrimary.name}, Sirius Gate Anchor ${spiritRetinue.siriusGateAnchor.name}, Abstract Transpersonal Operator ${spiritRetinue.abstractTranspersonal.name}, and Tri-Nodal Weaver ${spiritRetinue.triNodalWeaver.name}. Applicable Behenian Fixed Stars locked into the output: ${behenianStars.map((s) => s.name).join(", ")}.`;

  return (
    <div className="space-y-8">
      {/* ─── SECTION A: BEST ELEMENTAL & PLANETARY SQUARE SELECTION FOR SOI ─── */}
      <div className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2a1e0d] pb-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#d4a843]">
              Optimal Square Selection Engine · Planetary &amp; Elemental Suitability
            </span>
            <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-0.5">
              Best Planetary &amp; Elemental Squares for Statement of Intent
            </h2>
            <p className="text-xs text-[#8b7355] mt-1">
              Evaluates all 7 planetary kameas, 139 OEMS zodiacal entities, and 4 elemental variants against your Statement of Intent and Fixed Natal Chart.
            </p>
          </div>
          <VoiceSynthesisButton
            text={officerNarration}
            label="Synthesize SOI Officers & Retinue (TTS)"
            voiceName="Charon"
          />
        </div>

        {/* 3-Card Selection Summary: Planetary Body Square, OEMS Zodiacal Entity Square, Best Elemental Variant */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Best Planetary Square */}
          <div className="bg-[#070604] border border-[#d4a843]/70 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#d4a843] font-semibold">
                1. Selected Planetary Square
              </span>
              <Grid className="w-4 h-4 text-[#d4a843]" />
            </div>
            <div className="font-display text-xl font-bold text-[#f0c060]">
              {squareRec.recommendedPlanetarySquare.size}×{squareRec.recommendedPlanetarySquare.size} Kamea of {squareRec.recommendedPlanetarySquare.planet} ({squareRec.recommendedPlanetarySquare.hebrewName})
            </div>
            <div className="font-mono-tabular text-xs text-[#a8b4c0] space-y-1">
              <div>Traditional MC: <span className="text-[#f0c060]">{squareRec.recommendedPlanetarySquare.traditionalMC}</span> · Total Sum: <span className="text-[#f0c060]">{squareRec.recommendedPlanetarySquare.traditionalSum}</span></div>
              <div>OEMS Body Value (V): <span className="text-[#f0c060]">{squareRec.recommendedPlanetarySquare.oemsBodyValue}</span> · 8V Authority: <span className="text-[#f0c060]">{squareRec.recommendedPlanetarySquare.oemsBodyAdjuster8V}</span></div>
            </div>
            <p className="text-xs text-[#e8d5a8] leading-relaxed pt-1 border-t border-[#2a1e0d]">
              {squareRec.recommendedPlanetarySquare.rationale}
            </p>
          </div>

          {/* Card 2: Best OEMS Natal / Zodiacal Sub-Entity Square */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#d4a843] font-semibold">
                2. Selected OEMS Natal Gate Entity
              </span>
              <ShieldCheck className="w-4 h-4 text-[#d4a843]" />
            </div>
            <div className="font-display text-xl font-bold text-[#f0c060]">
              {squareRec.recommendedOemsZodiacEntity.name} (V = {squareRec.recommendedOemsZodiacEntity.gematriaValue})
            </div>
            <div className="font-mono-tabular text-xs text-[#a8b4c0] space-y-1">
              <div>Class: <span className="text-[#f0c060]">{squareRec.recommendedOemsZodiacEntity.entityClass}</span></div>
              <div>Zodiac Sector: <span className="text-[#f0c060]">{squareRec.recommendedOemsZodiacEntity.sign}</span></div>
            </div>
            <p className="text-xs text-[#e8d5a8] leading-relaxed pt-1 border-t border-[#2a1e0d]">
              {squareRec.recommendedOemsZodiacEntity.natalConnection}
            </p>
          </div>

          {/* Card 3: Best Elemental Square Variant */}
          <div
            className="p-5 border space-y-3"
            style={{ backgroundColor: elStyle.bg, borderColor: elStyle.border }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold" style={{ color: elStyle.text }}>
                3. Best Elemental Square for SOI
              </span>
              <span className="font-mono-tabular text-xs font-bold" style={{ color: elStyle.text }}>
                Match: {squareRec.recommendedElementalVariant.suitabilityScore}%
              </span>
            </div>
            <div className="font-display text-xl font-bold" style={{ color: elStyle.text }}>
              {bestElement} Square ({squareRec.recommendedElementalVariant.archangelLabel})
            </div>
            <div className="font-mono-tabular text-xs text-[#e8d5a8]">
              Matrix Rule: {squareRec.recommendedElementalVariant.transformationRule}
            </div>
            <p className="text-xs text-[#e8d5a8] leading-relaxed pt-1 border-t border-white/15">
              {squareRec.recommendedElementalVariant.whyBestSuitsSoi}
            </p>
          </div>
        </div>

        {/* All 4 Elemental Variants Comparison Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {squareRec.allElementalEvaluations.map((ev) => {
            const isWinner = ev.element === bestElement;
            return (
              <div
                key={ev.element}
                className={`p-3 border text-xs ${
                  isWinner
                    ? "bg-[#16100a] border-[#d4a843] text-[#f0c060]"
                    : "bg-[#070604] border-[#2a1e0d] text-[#8b7355]"
                }`}
              >
                <div className="flex items-center justify-between font-mono-tabular font-bold">
                  <span>
                    {ev.element.toUpperCase()} {isWinner ? "· ★ SELECTED" : ""}
                  </span>
                  <span>{ev.suitabilityScore}/100</span>
                </div>
                <div className="text-[11px] text-[#a8b4c0] mt-0.5">{ev.archangelLabel}</div>
                <p className="text-[11px] text-[#e8d5a8] mt-1.5 leading-snug">{ev.summary}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── SECTION B: STATEMENT OF INTENT GEMATRIA & 8-OFFICER GENERATOR ──── */}
      <div className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2a1e0d] pb-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#d4a843]">
              OEMS Statement of Intent Officer Generator · Verified Shadrach Formulas
            </span>
            <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-0.5">
              Generated Eight-Officer Hierarchy for Your Statement of Intent (V = {soiGematria.totalGematriaV})
            </h2>
            <p className="text-xs text-[#8b7355] mt-1">
              Transliterates your Statement of Intent into Sefer Yetzirah Hebrew &amp; Alphabet of the Magi glyphs, computes its exact Gematria (<span className="text-[#f0c060] font-mono-tabular">V = {soiGematria.totalGematriaV}</span>), constructs its custom { bestElement } Kamea, and derives all 8 Officers with full esoteric explanations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowHebrewSoiGrid(!showHebrewSoiGrid)}
            className="px-3.5 py-2 text-xs border border-[#d4a843] text-[#f0c060] bg-[#16100a] cursor-pointer whitespace-nowrap shrink-0"
          >
            {showHebrewSoiGrid ? "View SOI Square in Arabic Numerals" : "View SOI Square in Hebrew Cipher"}
          </button>
        </div>

        {/* SOI Transliteration & Word-by-Word Gematria */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#070604] border border-[#2a1e0d] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs border-b border-[#2a1e0d] pb-2">
              <span className="text-[#d4a843] font-semibold uppercase tracking-wider">
                Statement of Intent Hebrew / Magi Cipher Breakdown
              </span>
              <span className="font-mono-tabular text-[#f0c060] font-bold">
                Total Adjuster (V_SOI) = {soiGematria.totalGematriaV} · Digital Root = {soiGematria.reducedRoot}
              </span>
            </div>
            <div className="text-xs font-mono-tabular text-[#e8d5a8] space-y-1.5">
              <div>
                <span className="text-[#8b7355]">Hebrew Inscription:</span>{" "}
                <span className="text-sm text-[#f0c060] tracking-wider" dir="rtl">
                  {soiGematria.hebrewTransliteration}
                </span>
              </div>
              <div>
                <span className="text-[#8b7355]">Alphabet of the Magi:</span>{" "}
                <span className="text-sm text-[#d4a843] tracking-wider font-magi">
                  {soiGematria.magiTransliteration}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {soiGematria.wordValues.map((wv, idx) => (
                <div
                  key={idx}
                  className="px-2 py-1 bg-[#0f0b06] border border-[#2a1e0d] text-[11px] font-mono-tabular"
                >
                  <span className="text-[#e8d5a8]">{wv.word}</span>{" "}
                  <span className="text-[#8b7355]">({wv.hebrew})</span> ={" "}
                  <span className="text-[#f0c060] font-semibold">{wv.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Custom SOI Elemental Kamea Grid */}
          <div
            className="lg:col-span-5 p-4 border space-y-3"
            style={{ backgroundColor: elStyle.bg, borderColor: elStyle.border }}
          >
            <div className="text-center">
              <div className="font-display text-sm font-bold" style={{ color: elStyle.text }}>
                Custom SOI {bestElement} Kamea ({squareRec.recommendedPlanetarySquare.size}×{squareRec.recommendedPlanetarySquare.size} · MC = {soiGematria.totalGematriaV})
              </div>
              <div className="text-[11px] text-[#a8b4c0] font-mono-tabular">
                Every row &amp; column sums to your Statement of Intent ({soiGematria.totalGematriaV})
              </div>
            </div>
            <div
              className="grid gap-[1px] mx-auto max-w-[320px] border"
              style={{
                gridTemplateColumns: `repeat(${squareRec.recommendedPlanetarySquare.size}, minmax(0, 1fr))`,
                backgroundColor: elStyle.border,
                borderColor: elStyle.border,
              }}
            >
              {squareRec.soiCustomKameaGrid.flat().map((val, idx) => (
                <div
                  key={idx}
                  className="text-center font-mono-tabular py-1.5 px-0.5"
                  style={{
                    backgroundColor: elStyle.bg,
                    color: elStyle.text,
                    fontSize: squareRec.recommendedPlanetarySquare.size > 7 ? "10px" : "12px",
                  }}
                >
                  {showHebrewSoiGrid ? toHebrewNumber(val) : val}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Complete 8-Officer Table with Full Explanations for Statement of Intent */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#2a1e0d] text-[#8b7355] font-mono-tabular">
                <th className="py-2.5 pr-3">Officer Rank</th>
                <th className="py-2.5 px-2 text-right">SOI Value</th>
                <th className="py-2.5 px-2 text-right">Heb Cipher</th>
                <th className="py-2.5 px-2 text-right">Angel (Ar/Heb)</th>
                <th className="py-2.5 px-2 text-right">Jinn (Ar/Heb)</th>
                <th className="py-2.5 px-3">Mathematical &amp; Esoteric Office</th>
                <th className="py-2.5 pl-3">Specific Application to Your Statement of Intent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a1e0d]/60">
              {soiOfficers.map((off) => {
                const isAdjuster = off.rank === "Adjuster";
                return (
                  <tr
                    key={off.rank}
                    className={isAdjuster ? "bg-[#16100a] text-[#f0c060]" : "hover:bg-[#16100a]/40"}
                  >
                    <td className="py-3 pr-3 font-display font-bold whitespace-nowrap">
                      {off.rank}
                      {isAdjuster && <div className="text-[10px] text-[#d4a843] font-mono-tabular">★ OPERATIVE KEY</div>}
                    </td>
                    <td className="py-3 px-2 text-right font-mono-tabular font-bold whitespace-nowrap">
                      {off.number.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right font-serif text-sm text-[#d4a843] whitespace-nowrap" dir="rtl">
                      {off.hebrewCipher}
                    </td>
                    <td className="py-3 px-2 text-right font-mono-tabular text-[#a8b4c0] whitespace-nowrap">
                      {off.angelArabic.toLocaleString()} / <span className="text-[#f0c060]">{off.angelHebrew.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-2 text-right font-mono-tabular text-[#8b7355] whitespace-nowrap">
                      {off.jinnArabic.toLocaleString()} / <span className="text-[#c47c3b]">{off.jinnHebrew.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-3 text-[#e8d5a8] leading-relaxed max-w-[270px]">
                      {off.esotericRole}
                    </td>
                    <td className="py-3 pl-3 text-[#d4a843] leading-relaxed max-w-[310px]">
                      {off.soiOperativeApplication}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── SECTION C: STELLAS DAEMONUM SPIRIT RETINUE (LOGICAL + ABSTRACT) ── */}
      <div className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-5">
        <div className="border-b border-[#2a1e0d] pb-3">
          <span className="text-xs uppercase tracking-widest text-[#d4a843]">
            Stellas Daemonum (77 Spirits Database) · Multi-Dimensional Retinue Selection
          </span>
          <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-0.5">
            Assembled Spirit Council: Logical, Sirius Gate, Abstract &amp; Tri-Nodal Operators
          </h2>
          <p className="text-xs text-[#8b7355] mt-1">
            Rather than relying on a single spirit, the Grimoire cross-references all 77 spirits from the <em>Book of Offices</em> and <em>Lemegeton</em> to pair the most direct <strong>Logical Specialist</strong> with the <strong>Natal Sirius Gate Anchor</strong>, the <strong>Abstract Non-Local Operator</strong>, and the <strong>Tri-Nodal Natal Weaver</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { label: "01. LOGICAL PRIMARY SPECIALIST", sp: spiritRetinue.logicalPrimary, accent: "#d4a843" },
            { label: "02. NATAL SIRIUS GATE ANCHOR (CANCER 14°)", sp: spiritRetinue.siriusGateAnchor, accent: "#FFCC00" },
            { label: "03. ABSTRACT TRANSPERSONAL OPERATOR", sp: spiritRetinue.abstractTranspersonal, accent: "#00CCFF" },
            { label: "04. TRI-NODAL NATAL BRIDGE WEAVER", sp: spiritRetinue.triNodalWeaver, accent: "#f0c060" },
          ].map(({ label, sp, accent }) => (
            <div key={label} className="bg-[#070604] border border-[#2a1e0d] p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono-tabular">
                <span style={{ color: accent }} className="font-bold">
                  {label}
                </span>
                <span className="text-[#8b7355]">{sp.source}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-bold text-[#f0c060]">
                  {sp.name} <span className="text-xs font-normal text-[#8b7355]">({sp.aliases.join(", ")})</span>
                </h3>
                <span className="text-xs font-mono-tabular text-[#d4a843]">
                  {sp.rank} · {sp.quarter} ({sp.quarterKing})
                </span>
              </div>
              <div className="text-xs font-mono-tabular text-[#a8b4c0]">
                Jurisdiction: {sp.decanOrMansion} · Planets: {sp.planets.join("/")} · Stars: {sp.fixedStars.join(", ")}
              </div>
              <div className="text-xs text-[#e8d5a8] pt-1 border-t border-[#2a1e0d]">
                <strong className="text-[#d4a843]">Documented Powers:</strong> {sp.powers.join(" · ")}
              </div>
              <p className="text-xs text-[#8b7355] leading-relaxed">
                <strong className="text-[#f0c060]">Selection Logic:</strong> {sp.whySelectedForSoi}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Dynamic Contributors Ranked by the SOI AI from the Hidden 77-Spirit Database */}
        <div className="pt-4 border-t border-[#2a1e0d] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#d4a843] uppercase tracking-wider font-semibold">
              SOI AI Autonomous Query · Top Ranked Contributors Across All {aiDatabaseNav.totalRecordsScanned.stellasSpirits} Hidden Stellas Daemonum Spirits
            </span>
            <span className="font-mono-tabular text-[#8b7355]">
              Cross-referenced with {aiDatabaseNav.totalRecordsScanned.oemsEntities} OEMS Entities · {aiDatabaseNav.totalRecordsScanned.lunarMansions} Mansions · {aiDatabaseNav.totalRecordsScanned.zodiacalDecans} Decans
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {aiDatabaseNav.matched77SpiritContributors.map(({ spirit, relevanceScore, aiReason }) => (
              <div key={spirit.id} className="bg-[#070604] border border-[#2a1e0d] p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-mono-tabular">
                  <span className="font-display text-sm font-bold text-[#f0c060]">
                    {spirit.name}{" "}
                    <span className="text-[11px] font-normal text-[#8b7355]">({spirit.rank})</span>
                  </span>
                  <span className="text-[#d4a843] font-bold">{relevanceScore}% SOI Fit</span>
                </div>
                <div className="text-[11px] font-mono-tabular text-[#a8b4c0]">
                  {spirit.quarter} ({spirit.quarterKing}) · {spirit.zodiac} ({spirit.decan}) · Mansion {spirit.lunarMansion}
                </div>
                <div className="text-[11px] text-[#e8d5a8]">{spirit.powers}</div>
                <div className="text-[11px] text-[#8b7355] pt-1 border-t border-[#2a1e0d]/70">
                  <span className="text-[#d4a843]">AI Traversal:</span> {aiReason}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI-Retrieved Lunar Mansion (Picatrix Image), Decan, OEMS Harmonic Match & Odu */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[#2a1e0d]">
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-1.5 text-xs">
            <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#d4a843]">
              AI-Selected Lunar Mansion (1 of {aiDatabaseNav.totalRecordsScanned.lunarMansions})
            </div>
            <div className="font-display text-base font-bold text-[#f0c060]">
              Mansion {aiDatabaseNav.selectedLunarMansion.num}: {aiDatabaseNav.selectedLunarMansion.name} ({aiDatabaseNav.selectedLunarMansion.arabicMeaning})
            </div>
            <div className="font-mono-tabular text-[11px] text-[#a8b4c0]">
              {aiDatabaseNav.selectedLunarMansion.tropical} · Angel: <span className="text-[#f0c060]">{aiDatabaseNav.selectedLunarMansion.picatrixRuler}</span>
            </div>
            <p className="text-[11px] text-[#e8d5a8]">
              <strong className="text-[#d4a843]">Picatrix Talismanic Image:</strong> {aiDatabaseNav.selectedLunarMansion.picatrixImage}
            </p>
          </div>

          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-1.5 text-xs">
            <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#d4a843]">
              AI-Selected Decan &amp; OEMS Harmonic Match
            </div>
            <div className="font-display text-base font-bold text-[#f0c060]">
              {aiDatabaseNav.selectedDecan.decan === 1 ? "1st" : aiDatabaseNav.selectedDecan.decan === 2 ? "2nd" : "3rd"} Decan of {aiDatabaseNav.selectedDecan.sign} ({aiDatabaseNav.selectedDecan.degrees})
            </div>
            <div className="font-mono-tabular text-[11px] text-[#a8b4c0]">
              Decan Angel: <span className="text-[#f0c060]">{aiDatabaseNav.selectedDecan.oemsDecanAngel} ({aiDatabaseNav.selectedDecan.oemsDecanValue})</span>
            </div>
            <p className="text-[11px] text-[#e8d5a8]">
              <strong className="text-[#d4a843]">Closest OEMS Gematria Resonance to SOI ({soiGematria.totalGematriaV}):</strong>{" "}
              {aiDatabaseNav.matchedOemsHierarchy.harmonicGematriaMatch.name} (V = {aiDatabaseNav.matchedOemsHierarchy.harmonicGematriaMatch.value}, {aiDatabaseNav.matchedOemsHierarchy.harmonicGematriaMatch.entityClass})
            </p>
          </div>

          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-1.5 text-xs">
            <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#d4a843]">
              AI-Selected Four Armies &amp; Odu Signature
            </div>
            <div className="font-display text-base font-bold text-[#f0c060]">
              {aiDatabaseNav.selectedAbramelinSquare.name} ({archetype.abramelinName}) · {aiDatabaseNav.selectedOdu.name}
            </div>
            <div className="font-mono-tabular text-[11px] text-[#a8b4c0]">
              Orisha: <span className="text-[#f0c060]">{aiDatabaseNav.selectedOdu.orisha}</span> · Binary: {aiDatabaseNav.selectedOdu.binaryPattern.join("-")}
            </div>
            <p className="text-[11px] text-[#e8d5a8]">
              {aiDatabaseNav.selectedAbramelinSquare.domain} — {aiDatabaseNav.selectedOdu.traditionalMeaning}
            </p>
          </div>
        </div>

      </div>


      {/* ─── SECTION D: APPLICABLE BEHENIAN FIXED STARS IN FINAL OUTPUT ──────── */}
      <div className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-5">
        <div className="border-b border-[#2a1e0d] pb-3">
          <span className="text-xs uppercase tracking-widest text-[#d4a843]">
            Cornelius Agrippa · Fifteen Behenian Fixed Stars Synthesis
          </span>
          <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-0.5">
            Behenian Fixed Stars Incorporated into the Final Talisman Output
          </h2>
          <p className="text-xs text-[#8b7355] mt-1">
            Each star below is geometrically plotted onto <strong>Layer 2 (MATRIX)</strong> of the 3000×3000 px vector canvas at its exact ecliptic degree and contributes its lapidary and herbal condenser to the consecration suffumigation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {behenianStars.map((star) => (
            <div key={star.name} className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-[#f0c060]">{star.name}</span>
                <span className="font-mono-tabular text-[#FFCC00]">
                  {star.position} ({star.svgDegreeAngle}° Vector)
                </span>
              </div>
              <div className="font-mono-tabular text-[#a8b4c0]">
                Nature: {star.planetaryNature} · Stone: <span className="text-[#f0c060]">{star.stone}</span> · Herb: <span className="text-[#f0c060]">{star.herb}</span>
              </div>
              <div className="text-[#d4a843]">{star.natalLink}</div>
              <div className="text-[#e8d5a8] pt-1 border-t border-[#2a1e0d]">
                <strong>Agrippa Talismanic Virtue:</strong> {star.agrippaVirtue}
              </div>
              <div className="text-[#8b7355]">
                <strong className="text-[#e8d5a8]">Vector &amp; Ritual Integration:</strong> {star.roleInFinalTalisman}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── SECTION E: NEXT STEPS TO ELEVATE & PERFECT THE TALISMAN ENGINE ──── */}
      <div className="bg-[#0f0b06] border border-[#d4a843]/50 p-6 space-y-4">
        <div className="border-b border-[#2a1e0d] pb-3">
          <span className="text-xs uppercase tracking-widest text-[#d4a843]">
            Architectural &amp; Operative Roadmap · Next Steps to Elevate the System
          </span>
          <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-0.5">
            Four-Phase Protocol to Maximize Talismanic Efficacy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GRIMOIRE_EVOLUTION_ROADMAP.map((step) => (
            <div key={step.phase} className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2 text-xs">
              <div className="text-[#d4a843] font-mono-tabular font-semibold uppercase">
                {step.phase}
              </div>
              <div className="font-display text-base font-bold text-[#f0c060]">
                {step.title}
              </div>
              <p className="text-[#e8d5a8] leading-relaxed">
                <strong className="text-[#a8b4c0]">Technical Mechanism:</strong> {step.technicalMechanism}
              </p>
              <p className="text-[#8b7355] leading-relaxed">
                <strong className="text-[#d4a843]">Operative Advantage:</strong> {step.ritualAdvantage}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
