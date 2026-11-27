import { jsPDF } from "jspdf";
import {
  IntentArchetype,
  EvaluatedElectionDay,
  PLANET_CORRESPONDENCES,
} from "../data/grimoireData";
import {
  SoiGematriaBreakdown,
  ExplainedOfficerRank,
  SquareSelectionRecommendation,
  SpiritRetinueMember,
  BehenianStarEntry,
  SoiAiDatabaseNavigationResult,
  GRIMOIRE_EVOLUTION_ROADMAP,
} from "../data/soiSynthesisEngine";
import { AestheticMode, AESTHETIC_SOLUTIONS } from "../components/TalismanVectorCanvas";

export interface ExportGrimoirePdfParams {
  originalStatement: string;
  primaryObjective: string;
  secondaryObjectives: string[];
  operativeKeywords: string[];
  ritualFunction: string;
  archetype: IntentArchetype;
  activeElection: EvaluatedElectionDay;
  topThreeCandidates: EvaluatedElectionDay[];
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
  aestheticMode: AestheticMode;
  exportFilename: string;
  svgElement: SVGSVGElement | null;
}

async function renderSvgToPngDataUrl(svgEl: SVGSVGElement | null): Promise<string | null> {
  if (!svgEl) return null;
  try {
    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(svgEl);
    if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
      svgString = svgString.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    svgString = svgString.replace(/#[0-9a-fA-F]{8}\b/g, (m) => m.slice(0, 7));

    const encoded = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString);
    return await new Promise<string | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 1400;
        canvas.height = 1400;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = "#070604";
        ctx.fillRect(0, 0, 1400, 1400);
        ctx.drawImage(img, 0, 0, 1400, 1400);
        resolve(canvas.toDataURL("image/png", 0.95));
      };
      img.onerror = () => resolve(null);
      img.src = encoded;
    });
  } catch {
    return null;
  }
}

export async function exportConciseGrimoirePdf(params: ExportGrimoirePdfParams): Promise<void> {
  const {
    originalStatement,
    primaryObjective,
    secondaryObjectives,
    operativeKeywords,
    ritualFunction,
    archetype,
    activeElection,
    topThreeCandidates,
    soiGematria,
    soiOfficers,
    squareRec,
    spiritRetinue,
    behenianStars,
    aiDatabaseNav,
    aestheticMode,
    exportFilename,
    svgElement,
  } = params;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "letter", // 612 x 792 pt
  });

  const W = 612;
  const H = 792;
  const M = 28;
  const CW = W - M * 2;
  const planetCorr = PLANET_CORRESPONDENCES[archetype.planet] || PLANET_CORRESPONDENCES.Mercury;

  const drawPageBackground = (pageNum: number, subtitle: string) => {
    // Dark obsidian parchment background
    doc.setFillColor(10, 8, 5);
    doc.rect(0, 0, W, H, "F");

    // Outer double gilt border
    doc.setDrawColor(180, 138, 55);
    doc.setLineWidth(1.2);
    doc.rect(16, 16, W - 32, H - 32, "S");
    doc.setDrawColor(70, 50, 22);
    doc.setLineWidth(0.5);
    doc.rect(20, 20, W - 40, H - 40, "S");

    // Top Header Banner
    doc.setFillColor(20, 14, 9);
    doc.rect(M, 26, CW, 34, "F");
    doc.setDrawColor(140, 105, 40);
    doc.rect(M, 26, CW, 34, "S");

    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.setTextColor(240, 192, 96);
    doc.text("THE LIVING CROSSROADS GRIMOIRE — CONCISE SOI AI CODEX", M + 10, 41);

    doc.setFont("courier", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(195, 168, 120);
    doc.text(subtitle, M + 10, 53);

    doc.text(`PAGE ${pageNum} OF 3`, W - M - 10, 41, { align: "right" });
    doc.text(exportFilename.replace(".svg", ".pdf"), W - M - 10, 53, { align: "right" });

    // Bottom Footer
    doc.setFont("courier", "normal");
    doc.setFontSize(7);
    doc.setTextColor(139, 115, 85);
    doc.text(
      "Fixed Natal Epoch: Sun Gemini 20°38' (Capella) · Sirius Gate Cancer 14°20' (Mercury/Mars) · Ascendant Capricorn 19°50'",
      W / 2,
      H - 22,
      { align: "center" }
    );
  };

  const drawSectionHeader = (y: number, title: string, rightTag?: string): number => {
    doc.setFillColor(26, 18, 10);
    doc.rect(M, y, CW, 16, "F");
    doc.setDrawColor(180, 138, 55);
    doc.setLineWidth(0.6);
    doc.rect(M, y, CW, 16, "S");

    doc.setFont("times", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(240, 192, 96);
    doc.text(title, M + 6, y + 11);

    if (rightTag) {
      doc.setFont("courier", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(212, 168, 67);
      doc.text(rightTag, W - M - 6, y + 11, { align: "right" });
    }
    return y + 23;
  };

  // =========================================================================
  // PAGE 1: STATEMENT OF INTENT, ELECTION LOCK & OPTIMAL SQUARES + SOI KAMEA
  // =========================================================================
  drawPageBackground(
    1,
    `I. Statement of Intent (${archetype.key}) · Astrological Election · Planetary & Elemental Squares`
  );

  let y = 68;

  // Section I: Statement of Intent & Gematria Cipher
  y = drawSectionHeader(
    y,
    "I. STATEMENT OF INTENT & GEMATRIA CIPHER",
    `V_SOI = ${soiGematria.totalGematriaV} · Root = ${soiGematria.reducedRoot} · Archetype: ${archetype.key}`
  );

  doc.setFont("times", "italic");
  doc.setFontSize(9);
  doc.setTextColor(232, 213, 168);
  const stmtLines = doc.splitTextToSize(`"${originalStatement}"`, CW - 12);
  doc.text(stmtLines, M + 6, y);
  y += stmtLines.length * 11 + 3;

  doc.setFont("times", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(240, 192, 96);
  const objLines = doc.splitTextToSize(`Primary Objective: ${primaryObjective}`, CW - 12);
  doc.text(objLines, M + 6, y);
  y += objLines.length * 10 + 3;

  doc.setFont("times", "normal");
  doc.setFontSize(8);
  doc.setTextColor(210, 195, 165);
  secondaryObjectives.slice(0, 3).forEach((sec) => {
    const lines = doc.splitTextToSize(`• ${sec}`, CW - 16);
    doc.text(lines, M + 10, y);
    y += lines.length * 9.5;
  });

  doc.setFont("courier", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(185, 160, 110);
  doc.text(
    `Keywords: ${operativeKeywords.join(" · ")} | Orisha: ${archetype.orisha} | Seal: ${archetype.sealGeometry} / ${archetype.secondaryGeometry}`,
    M + 6,
    y + 4
  );
  y += 14;

  const wordSummary = soiGematria.wordValues
    .map((w) => `${w.word}=${w.value}`)
    .join(" · ");
  const wordLines = doc.splitTextToSize(`Word Gematria Breakdown: ${wordSummary}`, CW - 12);
  doc.setTextColor(168, 180, 192);
  doc.text(wordLines, M + 6, y);
  y += wordLines.length * 9 + 8;

  // Section II: Astrological Election Window
  y = drawSectionHeader(
    y,
    "II. AUTONOMOUS ASTROLOGICAL ELECTION (92-DAY EPHEMERIS)",
    `Selected Score: ${activeElection.dailyScore >= 0 ? "+" : ""}${activeElection.dailyScore} (${activeElection.mode})`
  );

  doc.setFont("times", "bold");
  doc.setFontSize(9);
  doc.setTextColor(240, 192, 96);
  doc.text(
    `Locked Election: ${activeElection.displayDate} (${activeElection.dayOfWeek}) — ${activeElection.recommendedHourDisplay}`,
    M + 6,
    y
  );
  y += 11;

  doc.setFont("times", "normal");
  doc.setFontSize(8);
  doc.setTextColor(232, 213, 168);
  doc.text(
    `Natal Activation: ${activeElection.topNatalActivation} | Classification: ${activeElection.classification} | Hour Code: ${activeElection.recommendedHourCode}`,
    M + 6,
    y
  );
  y += 12;

  doc.setFont("courier", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(185, 160, 110);
  topThreeCandidates.forEach((cand, idx) => {
    doc.text(
      `Candidate 0${idx + 1}: ${cand.displayDate} (${cand.dayOfWeek}) · Score ${cand.dailyScore >= 0 ? "+" : ""}${cand.dailyScore} (${cand.classification}) · ${cand.recommendedHourDisplay}`,
      M + 10,
      y
    );
    y += 10;
  });
  y += 6;

  // Section III: Best Planetary & Elemental Squares + Custom SOI Kamea Grid
  y = drawSectionHeader(
    y,
    "III. BEST PLANETARY & ELEMENTAL SQUARES FOR STATEMENT OF INTENT",
    `Match: ${squareRec.recommendedElementalVariant.element} Square (${squareRec.recommendedElementalVariant.suitabilityScore}%)`
  );

  const leftColW = CW * 0.58;
  const rightColX = M + leftColW + 12;
  const rightColW = CW - leftColW - 12;
  const sectionStartY = y;

  // Left side details of the 3 selected square layers
  doc.setFont("times", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(240, 192, 96);
  doc.text(
    `1. Planetary Square: ${squareRec.recommendedPlanetarySquare.size}x${squareRec.recommendedPlanetarySquare.size} Kamea of ${squareRec.recommendedPlanetarySquare.planet} (${squareRec.recommendedPlanetarySquare.hebrewName})`,
    M + 6,
    y
  );
  y += 10;

  doc.setFont("courier", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(168, 180, 192);
  doc.text(
    `Trad MC: ${squareRec.recommendedPlanetarySquare.traditionalMC} · Sum: ${squareRec.recommendedPlanetarySquare.traditionalSum} · OEMS V: ${squareRec.recommendedPlanetarySquare.oemsBodyValue} · 8V: ${squareRec.recommendedPlanetarySquare.oemsBodyAdjuster8V}`,
    M + 6,
    y
  );
  y += 10;

  doc.setFont("times", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(220, 205, 175);
  const pRatLines = doc.splitTextToSize(squareRec.recommendedPlanetarySquare.rationale, leftColW - 10);
  doc.text(pRatLines, M + 6, y);
  y += pRatLines.length * 9.5 + 4;

  doc.setFont("times", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(240, 192, 96);
  doc.text(
    `2. OEMS Natal Gate Entity: ${squareRec.recommendedOemsZodiacEntity.name} (V = ${squareRec.recommendedOemsZodiacEntity.gematriaValue})`,
    M + 6,
    y
  );
  y += 10;

  doc.setFont("times", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(220, 205, 175);
  const zLines = doc.splitTextToSize(
    `${squareRec.recommendedOemsZodiacEntity.entityClass} (${squareRec.recommendedOemsZodiacEntity.sign}) — ${squareRec.recommendedOemsZodiacEntity.natalConnection}`,
    leftColW - 10
  );
  doc.text(zLines, M + 6, y);
  y += zLines.length * 9.5 + 4;

  doc.setFont("times", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(240, 192, 96);
  doc.text(
    `3. Best Elemental Variant: ${squareRec.recommendedElementalVariant.element} Square (${squareRec.recommendedElementalVariant.archangelLabel})`,
    M + 6,
    y
  );
  y += 10;

  doc.setFont("times", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(220, 205, 175);
  const eLines = doc.splitTextToSize(
    `Rule: ${squareRec.recommendedElementalVariant.transformationRule}. ${squareRec.recommendedElementalVariant.whyBestSuitsSoi}`,
    leftColW - 10
  );
  doc.text(eLines, M + 6, y);
  y += eLines.length * 9.5 + 6;

  // All 4 Elemental Suitability Scores
  const elScoresLine = squareRec.allElementalEvaluations
    .map((ev) => `${ev.element}: ${ev.suitabilityScore}/100`)
    .join("  |  ");
  doc.setFont("courier", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(212, 168, 67);
  doc.text(`Elemental Suitability: ${elScoresLine}`, M + 6, y);

  // Right side: Custom SOI Elemental Kamea Grid Box
  const gridN = squareRec.recommendedPlanetarySquare.size;
  const gridBoxSize = Math.min(rightColW - 8, 175);
  const cellSize = gridBoxSize / gridN;
  const gridStartX = rightColX + (rightColW - gridBoxSize) / 2;
  const gridStartY = sectionStartY + 12;

  doc.setFont("times", "bold");
  doc.setFontSize(8);
  doc.setTextColor(240, 192, 96);
  doc.text(
    `Custom SOI ${squareRec.recommendedElementalVariant.element} Kamea (${gridN}x${gridN} · MC=${soiGematria.totalGematriaV})`,
    rightColX + rightColW / 2,
    sectionStartY + 4,
    { align: "center" }
  );

  doc.setDrawColor(180, 138, 55);
  doc.setLineWidth(0.5);
  for (let r = 0; r < gridN; r++) {
    for (let c = 0; c < gridN; c++) {
      const cx = gridStartX + c * cellSize;
      const cy = gridStartY + r * cellSize;
      doc.setFillColor(18, 13, 8);
      doc.rect(cx, cy, cellSize, cellSize, "FD");
      doc.setFont("courier", "bold");
      doc.setFontSize(gridN > 7 ? 6 : 7);
      doc.setTextColor(240, 192, 96);
      const val = squareRec.soiCustomKameaGrid[r]?.[c] ?? 0;
      doc.text(String(val), cx + cellSize / 2, cy + cellSize / 2 + 2.2, { align: "center" });
    }
  }

  // =========================================================================
  // PAGE 2: 8-OFFICER HIERARCHY, 77-SPIRIT COUNCIL, BEHENIAN STARS & NEXT STEPS
  // =========================================================================
  doc.addPage();
  drawPageBackground(
    2,
    `II. Eight-Officer Hierarchy (V=${soiGematria.totalGematriaV}) · 77-Spirit Retinue · Behenian Fixed Stars · Next Steps`
  );

  y = 68;

  // Section IV: 8-Officer Hierarchy for Statement of Intent
  y = drawSectionHeader(
    y,
    `IV. GENERATED EIGHT-OFFICER HIERARCHY FOR STATEMENT OF INTENT (V = ${soiGematria.totalGematriaV})`,
    `High Overseer = ${soiOfficers[7]?.number.toLocaleString()}`
  );

  // Table header
  doc.setFillColor(22, 16, 10);
  doc.rect(M, y - 6, CW, 13, "F");
  doc.setFont("courier", "bold");
  doc.setFontSize(7);
  doc.setTextColor(212, 168, 67);
  doc.text("OFFICER RANK", M + 4, y + 3);
  doc.text("SOI VALUE", M + 88, y + 3);
  doc.text("ANGEL (AR/HEB)", M + 148, y + 3);
  doc.text("JINN (AR/HEB)", M + 232, y + 3);
  doc.text("OPERATIVE APPLICATION TO STATEMENT OF INTENT", M + 312, y + 3);
  y += 14;

  soiOfficers.forEach((off) => {
    const isAdj = off.rank === "Adjuster";
    const appLines = doc.splitTextToSize(off.soiOperativeApplication, CW - 316);
    const rowH = Math.max(15, appLines.length * 8.5 + 4);

    if (isAdj) {
      doc.setFillColor(32, 22, 11);
      doc.rect(M, y - 7, CW, rowH, "F");
    }
    doc.setDrawColor(55, 40, 20);
    doc.line(M, y - 7 + rowH, W - M, y - 7 + rowH);

    doc.setFont("times", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(isAdj ? 240 : 225, isAdj ? 192 : 185, isAdj ? 96 : 120);
    doc.text(off.rank + (isAdj ? " *" : ""), M + 4, y + 2);

    doc.setFont("courier", "bold");
    doc.setFontSize(7.2);
    doc.text(off.number.toLocaleString(), M + 88, y + 2);

    doc.setFont("courier", "normal");
    doc.setFontSize(6.8);
    doc.setTextColor(168, 180, 192);
    doc.text(`${off.angelArabic.toLocaleString()}/${off.angelHebrew.toLocaleString()}`, M + 148, y + 2);
    doc.text(`${off.jinnArabic.toLocaleString()}/${off.jinnHebrew.toLocaleString()}`, M + 232, y + 2);

    doc.setFont("times", "normal");
    doc.setFontSize(7.2);
    doc.setTextColor(232, 213, 168);
    doc.text(appLines, M + 312, y + 1);

    y += rowH;
  });
  y += 6;

  // Section V: Assembled 77-Spirit Retinue & AI Database Matches
  y = drawSectionHeader(
    y,
    "V. STELLAS DAEMONUM (77 SPIRITS) COUNCIL, LUNAR MANSION, DECAN & ODU",
    `Scanned: ${aiDatabaseNav.totalRecordsScanned.stellasSpirits} Spirits · ${aiDatabaseNav.totalRecordsScanned.oemsEntities} OEMS`
  );

  const retinueItems = [
    { role: "01. LOGICAL PRIMARY", sp: spiritRetinue.logicalPrimary },
    { role: "02. SIRIUS GATE ANCHOR", sp: spiritRetinue.siriusGateAnchor },
    { role: "03. ABSTRACT OPERATOR", sp: spiritRetinue.abstractTranspersonal },
    { role: "04. TRI-NODAL WEAVER", sp: spiritRetinue.triNodalWeaver },
  ];

  retinueItems.forEach((item) => {
    doc.setFont("times", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(240, 192, 96);
    doc.text(
      `${item.role}: ${item.sp.name} (${item.sp.rank} · ${item.sp.quarter}/${item.sp.quarterKing} · ${item.sp.decanOrMansion})`,
      M + 6,
      y
    );
    y += 9;

    doc.setFont("times", "normal");
    doc.setFontSize(7.3);
    doc.setTextColor(220, 205, 175);
    const spLines = doc.splitTextToSize(
      `Powers: ${item.sp.powers.join("; ")}. Why Selected: ${item.sp.whySelectedForSoi}`,
      CW - 12
    );
    doc.text(spLines, M + 10, y);
    y += spLines.length * 8.5 + 3;
  });

  // Top 6 AI-Ranked Contributors from 77-Spirit DB + Mansion/Decan/Odu
  const top6Str = aiDatabaseNav.matched77SpiritContributors
    .map((c) => `${c.spirit.name} (${c.relevanceScore}%)`)
    .join(" · ");
  doc.setFont("courier", "normal");
  doc.setFontSize(7);
  doc.setTextColor(212, 168, 67);
  doc.text(`Top 77-Spirit AI Matches: ${top6Str}`, M + 6, y + 2);
  y += 11;

  doc.setFont("times", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(232, 213, 168);
  const dbMatchLines = doc.splitTextToSize(
    `Lunar Mansion ${aiDatabaseNav.selectedLunarMansion.num} (${aiDatabaseNav.selectedLunarMansion.name}, Angel ${aiDatabaseNav.selectedLunarMansion.picatrixRuler}): Picatrix Image — ${aiDatabaseNav.selectedLunarMansion.picatrixImage}. | Decan: ${aiDatabaseNav.selectedDecan.key} (${aiDatabaseNav.selectedDecan.degrees}, Angel ${aiDatabaseNav.selectedDecan.oemsDecanAngel}=${aiDatabaseNav.selectedDecan.oemsDecanValue}). | OEMS Gematria Match: ${aiDatabaseNav.matchedOemsHierarchy.harmonicGematriaMatch.name} (V=${aiDatabaseNav.matchedOemsHierarchy.harmonicGematriaMatch.value}). | Odu: ${aiDatabaseNav.selectedOdu.name} (${aiDatabaseNav.selectedOdu.binaryPattern.join("-")}).`,
    CW - 12
  );
  doc.text(dbMatchLines, M + 6, y);
  y += dbMatchLines.length * 8.8 + 6;

  // Section VI: Applicable Behenian Fixed Stars & Next Steps Protocol
  y = drawSectionHeader(
    y,
    "VI. APPLICABLE BEHENIAN FIXED STARS & FOUR-PHASE EVOLUTION PROTOCOL",
    `${behenianStars.length} Fixed Stars Locked`
  );

  behenianStars.forEach((st) => {
    doc.setFont("times", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(240, 192, 96);
    doc.text(
      `• ${st.name} (${st.position} · ${st.svgDegreeAngle}° Vector · Nature: ${st.planetaryNature} · Stone: ${st.stone} · Herb: ${st.herb})`,
      M + 6,
      y
    );
    y += 8.5;
    doc.setFont("times", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(210, 195, 165);
    const stLines = doc.splitTextToSize(`${st.natalLink} Virtue: ${st.agrippaVirtue}`, CW - 16);
    doc.text(stLines, M + 12, y);
    y += stLines.length * 8.2 + 2;
  });

  y += 3;
  GRIMOIRE_EVOLUTION_ROADMAP.forEach((step) => {
    if (y < H - 42) {
      doc.setFont("courier", "bold");
      doc.setFontSize(6.8);
      doc.setTextColor(212, 168, 67);
      doc.text(`${step.phase}: ${step.title}`, M + 6, y);
      y += 8.5;
    }
  });

  // =========================================================================
  // PAGE 3: COMPLETE TALISMAN PLATE IMAGE & 4 UNIQUE SOI PERSPECTIVE SOLUTIONS
  // =========================================================================
  doc.addPage();
  drawPageBackground(
    3,
    `III. Complete Talisman Plate (${aestheticMode}) · 4 Unique SOI Perspectives · Consecration Seal`
  );

  y = 68;
  y = drawSectionHeader(
    y,
    `VII. COMPLETE CONSECRATED TALISMAN PLATE (${AESTHETIC_SOLUTIONS[aestheticMode].solutionNumber}: ${AESTHETIC_SOLUTIONS[aestheticMode].perspectiveTitle})`,
    `3000 × 3000 px Master Plate`
  );

  const pngDataUrl = await renderSvgToPngDataUrl(svgElement);
  const plateSize = 310;
  const plateX = (W - plateSize) / 2;

  doc.setDrawColor(212, 168, 67);
  doc.setLineWidth(1);
  doc.rect(plateX - 4, y - 2, plateSize + 8, plateSize + 8, "S");

  if (pngDataUrl) {
    doc.addImage(pngDataUrl, "PNG", plateX, y + 2, plateSize, plateSize);
  } else {
    doc.setFillColor(18, 13, 8);
    doc.rect(plateX, y + 2, plateSize, plateSize, "F");
    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.setTextColor(240, 192, 96);
    doc.text("3000 x 3000 px Vector Talisman Plate", W / 2, y + plateSize / 2, {
      align: "center",
    });
  }

  y += plateSize + 18;

  // Section VIII: The 4 Unique SOI Perspective Solutions
  y = drawSectionHeader(
    y,
    "VIII. FOUR UNIQUE SOI PERSPECTIVE SOLUTIONS & VECTOR SPECIFICATIONS",
    `Active: ${aestheticMode}`
  );

  (
    [
      "OCCULT MINIMALISM",
      "SURREAL MYSTICISM",
      "SOFT ASTRAL",
      "INFERNAL BAROQUE",
    ] as AestheticMode[]
  ).forEach((mode) => {
    const sol = AESTHETIC_SOLUTIONS[mode];
    const isAct = mode === aestheticMode;
    doc.setFont("times", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(isAct ? 240 : 195, isAct ? 192 : 168, isAct ? 96 : 120);
    doc.text(
      `${isAct ? "★ " : "• "}${sol.solutionNumber} (${mode}) — ${sol.perspectiveTitle}`,
      M + 6,
      y
    );
    y += 8.5;

    doc.setFont("times", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(215, 200, 170);
    const sLines = doc.splitTextToSize(`${sol.howItViewsSoi} Spatial Spread: ${sol.spatialStrategy}`, CW - 16);
    doc.text(sLines, M + 12, y);
    y += sLines.length * 8.2 + 2.5;
  });

  y += 4;
  // Section IX: Ritual Activation & Consecration Seal
  y = drawSectionHeader(
    y,
    "IX. RITUAL ACTIVATION & CONSECRATION PROTOCOL",
    `Tone: ${planetCorr.tone} · Phoneme: ${planetCorr.phoneme} · Hex: ${planetCorr.primaryHex}`
  );

  doc.setFont("times", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(232, 213, 168);
  const actLines = doc.splitTextToSize(
    `Operative Function: ${ritualFunction} | Activation Protocol: ${archetype.activationProtocol} | Consecration Note: ${archetype.consecrationNote}`,
    CW - 12
  );
  doc.text(actLines, M + 6, y);

  const pdfFilename = exportFilename.replace(/\.svg$/i, "_GrimoireCodex.pdf");
  doc.save(pdfFilename);
}
