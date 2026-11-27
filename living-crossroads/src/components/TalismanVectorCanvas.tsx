import React from "react";
import {
  IntentArchetype,
  EvaluatedElectionDay,
  PLANET_CORRESPONDENCES,
  ARCHEOMETER_DB,
  PLANETARY_DOUBLE_LETTERS,
  generateFireSquare,
  toHebrewNumber,
  computeOfficers,
} from "../data/grimoireData";
import {
  ExplainedOfficerRank,
  SpiritRetinueMember,
  BehenianStarEntry,
} from "../data/soiSynthesisEngine";

export type AestheticMode =
  | "OCCULT MINIMALISM"
  | "SURREAL MYSTICISM"
  | "SOFT ASTRAL"
  | "INFERNAL BAROQUE";

export interface AestheticSolutionMeta {
  mode: AestheticMode;
  solutionNumber: string;
  perspectiveTitle: string;
  natalLens: string;
  themeSubtitle: string;
  spatialStrategy: string;
  howItViewsSoi: string;
  keyElementsSpread: string[];
  materialFinish: string;
}

export const AESTHETIC_SOLUTIONS: Record<AestheticMode, AestheticSolutionMeta> = {
  "OCCULT MINIMALISM": {
    mode: "OCCULT MINIMALISM",
    solutionNumber: "SOLUTION I OF IV",
    perspectiveTitle: "The Architectural Law Perspective",
    natalLens: "Capricorn Ascendant (19°50') · Saturn-Mercury Structural Clarity",
    themeSubtitle: "High-Breathing-Room Geometric Law & Uncrowded Negative Space",
    spatialStrategy:
      "Strips away inner clutter to leave a wide 480 px obsidian void between the outer horizon (R=1260 px) and the single central seal (R=760 px). Cardinal activators are pushed cleanly to the extreme outer margins (88 px inset), and Odu binary glyphs float wide in the East/West void.",
    howItViewsSoi:
      "Views your Statement of Intent as an immutable structural decree and cosmic contract—relying on razor-sharp proportion, restraint, and silence rather than ornamental density.",
    keyElementsSpread: [
      "Outer Margin Frameless Coordinates at Y=96 / Y=2904 / X=96 / X=2904",
      "Wide 480 px Negative-Space Annular Void (R=760 to R=1260)",
      "3 Hairline Behenian Star Vectors (Sirius, Capella, Vega) with Zero Spoke Clutter",
      "Wide-Flanking Odu Binary Pillars at X=520 (West) and X=2480 (East)",
    ],
    materialFinish: "Matte Black Obsidian Tablet with Hairline 24k Brushed Gold Inlay",
  },
  "SURREAL MYSTICISM": {
    mode: "SURREAL MYSTICISM",
    solutionNumber: "SOLUTION II OF IV",
    perspectiveTitle: "The Sirius Stellar Astrolabe Perspective",
    natalLens: "Mercury-Mars Conjunct Sirius (14°20' Cancer) & Sun Conjunct Capella (20°38' Gemini)",
    themeSubtitle: "Asymmetric Fixed-Star Triangulation, Vertical Axis Pillar & 4-Corner Spirit Sanctuaries",
    spatialStrategy:
      "Transforms the canvas into an octagonal celestial planisphere. Triangulates the 3 Behenian Fixed Stars (Sirius, Capella, Vega) across the sky, stacks the Odu legs and Word Square along a central vertical pillar (X=1500), and spreads the 4 Spirit Council seals into the 4 intercardinal corners.",
    howItViewsSoi:
      "Views your Statement of Intent as a stellar transmission descending from the Fixed Stars through the Sirius Gate into the four corners of manifestation.",
    keyElementsSpread: [
      "Asymmetric Behenian Star Triangle linking Sirius (104.33°), Capella (81.85°), and Vega (285.32°)",
      "Vertical Celestial Pillar (X=1500): Top Primary Odu (Y=560) → Central Matrix (Y=1500) → Bottom Secondary Odu (Y=2320)",
      "4 Intercardinal Spirit Sanctuaries at (430, 430), (2570, 430), (430, 2570), and (2570, 2570)",
      "Octagonal Astrolabe Outer Bezel (R=1410 px) with Eccentric Ecliptic Ring",
    ],
    materialFinish: "Deep Lapis Lazuli Enamel & Antique Astrolabe Brass with Beryl Star Nodes",
  },
  "SOFT ASTRAL": {
    mode: "SOFT ASTRAL",
    solutionNumber: "SOLUTION III OF IV",
    perspectiveTitle: "The Lunar-Harmonic 8-Officer Oracle Perspective",
    natalLens: "Moon Conjunct Uranus in Sagittarius (24°07') · 8 OEMS SOI Officers",
    themeSubtitle: "Open Crescent Mandala & 8 Orbital Officer Medallions (R=1110 px)",
    spatialStrategy:
      "Eliminates all heavy rectangular boxes. Opens the containment circles into breathing waxing/waning crescent arcs and distributes the 8 Statement-of-Intent Officers (Usurper through High Overseer) into 8 distinct orbital medallions spaced every 45° at R=1110 px.",
    howItViewsSoi:
      "Views your Statement of Intent as a resonant harmonic chord and 8-fold angelic/jinn orchestration—operating through magnetic attraction, intuition, and rhythmic sympathy.",
    keyElementsSpread: [
      "8 Orbital Officer Medallions (r=112 px) spaced every 45° along R=1110 px",
      "Open Waxing & Waning Crescent Containment Arcs (R=1340 px & R=840 px)",
      "Circularly Framed Borderless Center Kamea (R=330 px) with Floating Glyphs",
      "4 Lunar Crescent Cardinal Anchors at (1500, 140), (1500, 2860), (2860, 1500), (140, 1500)",
    ],
    materialFinish: "Hammered Astral Silver & Moonstone Disc on Midnight Indigo Velvet",
  },
  "INFERNAL BAROQUE": {
    mode: "INFERNAL BAROQUE",
    solutionNumber: "SOLUTION IV OF IV",
    perspectiveTitle: "The Chthonic Crossroads Quadrant Perspective",
    natalLens: "Mars in Cancer (14°15') · Saturn Retrograde (17°39' Sag) · Esu-Odara / Ogún Crossroads",
    themeSubtitle: "Monumental 4-Way Crossroads Axis & 4 Distinct Quadrant Tablets",
    spatialStrategy:
      "Divides the 3000 × 3000 px canvas with a bold orthogonal 4-Way Crossroads Axis (X=1500, Y=1500) into Four Quadrants (NW, NE, SW, SE). Places the 4 Spirit Retinue & Officer tablets cleanly inside the 4 open quadrants at (620, 620), (2380, 620), (620, 2380), and (2380, 2380) around a double-struck central seal.",
    howItViewsSoi:
      "Views your Statement of Intent as a sovereign executive command at the Crossroads—severing opposition, binding volatile forces, and commanding the four quarters.",
    keyElementsSpread: [
      "Full-Canvas Orthogonal Crossroads Axis (X=1500 & Y=1500) with 4 Cardinal Trident Gates",
      "NW Quadrant (620, 620): Logical Primary Spirit Tablet & Left Odu Seal",
      "NE Quadrant (2380, 620): Sirius Gate Spirit Tablet & Right Odu Seal",
      "SW (620, 2380) & SE (2380, 2380) Quadrants: Abstract Operator & Tri-Nodal Weaver Tablets",
    ],
    materialFinish: "Aged Ritual Bronze, Crimson Carnelian Inlay & Burnished Gold Relief",
  },
};

export interface LayerVisibility {
  GROUND: boolean;
  MATRIX: boolean;
  CIRCLE: boolean;
  SEAL: boolean;
  SQUARE: boolean;
  TEXT: boolean;
  ACTIVATE: boolean;
}

interface TalismanSvgProps {
  archetype: IntentArchetype;
  election: EvaluatedElectionDay;
  aesthetic: AestheticMode;
  visibleLayers: LayerVisibility;
  useMagiScript: boolean;
  useHebrewKamea: boolean;
  soiGematriaV?: number;
  soiOfficers?: ExplainedOfficerRank[];
  spiritRetinue?: {
    logicalPrimary: SpiritRetinueMember;
    siriusGateAnchor: SpiritRetinueMember;
    abstractTranspersonal: SpiritRetinueMember;
    triNodalWeaver: SpiritRetinueMember;
  };
  behenianStars?: BehenianStarEntry[];
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

// Helper to compute regular polygon points on the 3000x3000 canvas (center cx, cy)
export function getPolygonPoints(cx: number, cy: number, r: number, sides: number, rotDeg = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const rad = ((rotDeg + (i * 360) / sides) * Math.PI) / 180;
    const x = (cx + r * Math.cos(rad)).toFixed(2);
    const y = (cy + r * Math.sin(rad)).toFixed(2);
    pts.push(`${x},${y}`);
  }
  return pts.join(" ");
}

export const TalismanVectorCanvas: React.FC<TalismanSvgProps> = ({
  archetype,
  election,
  aesthetic,
  visibleLayers,
  useMagiScript,
  useHebrewKamea,
  soiGematriaV,
  soiOfficers,
  spiritRetinue,
  svgRef,
}) => {
  const planetInfo = PLANET_CORRESPONDENCES[archetype.planet] || PLANET_CORRESPONDENCES.Mercury;
  const archRow = ARCHEOMETER_DB.find((r) => r.sign === planetInfo.primarySign) || ARCHEOMETER_DB[2];
  const doubleLetter = PLANETARY_DOUBLE_LETTERS[archetype.planet] || PLANETARY_DOUBLE_LETTERS.Mercury;

  // Fallback officers if not passed
  const fallbackOfficers = computeOfficers(soiGematriaV || planetInfo.oemsValue, planetInfo.kameaSize, false);

  const paletteByAesthetic: Record<
    AestheticMode,
    {
      bgFill: string;
      bgInner: string;
      primaryStroke: string;
      secondaryStroke: string;
      accentGlow: string;
      textColor: string;
      strokeScale: number;
    }
  > = {
    "OCCULT MINIMALISM": {
      bgFill: "#060504",
      bgInner: "#0b0907",
      primaryStroke: "#d4a843",
      secondaryStroke: archRow.hex,
      accentGlow: "#f0c060",
      textColor: "#e8d5a8",
      strokeScale: 0.85,
    },
    "SURREAL MYSTICISM": {
      bgFill: "#060812",
      bgInner: "#10172a",
      primaryStroke: "#f0c060",
      secondaryStroke: "#00CCFF",
      accentGlow: "#FFCC00",
      textColor: "#f4e6c8",
      strokeScale: 1.1,
    },
    "SOFT ASTRAL": {
      bgFill: "#070a14",
      bgInner: "#11192e",
      primaryStroke: "#c8d6e5",
      secondaryStroke: "#d4a843",
      accentGlow: "#82ccdd",
      textColor: "#e6eef8",
      strokeScale: 0.9,
    },
    "INFERNAL BAROQUE": {
      bgFill: "#0b0303",
      bgInner: "#1c0707",
      primaryStroke: "#c92a2a",
      secondaryStroke: "#d4a843",
      accentGlow: "#ff6b35",
      textColor: "#f0c060",
      strokeScale: 1.35,
    },
  };

  const theme = paletteByAesthetic[aesthetic];
  const kameaN = planetInfo.kameaSize;
  const kameaGrid = generateFireSquare(planetInfo.kameaMC, kameaN);
  const abraRows = archetype.abramelinSquare;
  const abraDim = abraRows.length;

  const renderSealShape = (
    geometry: string,
    radius: number,
    stroke: string,
    strokeWidth: number,
    dashed = false,
    rotOffset = 0
  ) => {
    const dashAttr = dashed ? "18 14" : undefined;
    switch (geometry) {
      case "Triangle":
        return (
          <polygon
            points={getPolygonPoints(1500, 1500, radius, 3, -90 + rotOffset)}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={dashAttr}
          />
        );
      case "Square":
        return (
          <polygon
            points={getPolygonPoints(1500, 1500, radius, 4, -45 + rotOffset)}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={dashAttr}
          />
        );
      case "Pentagon":
        return (
          <g>
            <polygon
              points={getPolygonPoints(1500, 1500, radius, 5, -90 + rotOffset)}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={dashAttr}
            />
            <polygon
              points={[0, 2, 4, 1, 3]
                .map((idx) => {
                  const rad = ((-90 + rotOffset + idx * 72) * Math.PI) / 180;
                  return `${(1500 + radius * Math.cos(rad)).toFixed(1)},${(1500 + radius * Math.sin(rad)).toFixed(1)}`;
                })
                .join(" ")}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth * 0.65}
              opacity={0.75}
            />
          </g>
        );
      case "Hexagram":
        return (
          <g>
            <polygon
              points={getPolygonPoints(1500, 1500, radius, 3, -90 + rotOffset)}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={dashAttr}
            />
            <polygon
              points={getPolygonPoints(1500, 1500, radius, 3, 90 + rotOffset)}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={dashAttr}
            />
          </g>
        );
      case "Octagon":
        return (
          <g>
            <polygon
              points={getPolygonPoints(1500, 1500, radius, 8, -22.5 + rotOffset)}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={dashAttr}
            />
            <polygon
              points={getPolygonPoints(1500, 1500, radius, 4, rotOffset)}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth * 0.55}
              opacity={0.65}
            />
            <polygon
              points={getPolygonPoints(1500, 1500, radius, 4, 45 + rotOffset)}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth * 0.55}
              opacity={0.65}
            />
          </g>
        );
      case "Crescent":
        return (
          <g transform={`rotate(${rotOffset}, 1500, 1500)`}>
            <circle
              cx={1500}
              cy={1500}
              r={radius}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={dashAttr}
            />
            <path
              d={`M 1500 ${1500 - radius * 0.85} A ${radius * 0.85} ${radius * 0.85} 0 1 1 1500 ${1500 + radius * 0.85} A ${radius * 0.62} ${radius * 0.85} 0 1 0 1500 ${1500 - radius * 0.85} Z`}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
            />
          </g>
        );
      case "Circle":
      default:
        return (
          <g>
            <circle
              cx={1500}
              cy={1500}
              r={radius}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={dashAttr}
            />
            <circle cx={1500} cy={1500} r={radius * 0.14} fill="none" stroke={stroke} strokeWidth={strokeWidth} />
          </g>
        );
    }
  };

  // Render I / II Odu strokes at any coordinate
  const renderOduLeg = (pattern: [number, number, number, number], cx: number, topY: number, scale = 1, color = theme.accentGlow) => {
    return (
      <g transform={`translate(${cx}, ${topY}) scale(${scale})`}>
        {pattern.map((val, rowIdx) => {
          const y = rowIdx * 36;
          if (val === 1) {
            return (
              <line
                key={rowIdx}
                x1={0}
                y1={y}
                x2={0}
                y2={y + 22}
                stroke={color}
                strokeWidth={7}
                strokeLinecap="round"
              />
            );
          }
          return (
            <g key={rowIdx}>
              <line
                x1={-16}
                y1={y}
                x2={-16}
                y2={y + 22}
                stroke={color}
                strokeWidth={7}
                strokeLinecap="round"
              />
              <line
                x1={16}
                y1={y}
                x2={16}
                y2={y + 22}
                stroke={color}
                strokeWidth={7}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </g>
    );
  };

  // Helper to render the central Square/Kamea with custom box size & optional circular or borderless style
  const renderMatrixCore = (boxSize: number, circularFrame = false, minimalistFrame = false) => {
    const start = 1500 - boxSize / 2;
    const cellSize = boxSize / abraDim;
    const kCell = boxSize / kameaN;

    return (
      <g>
        {circularFrame ? (
          <circle
            cx="1500"
            cy="1500"
            r={boxSize * 0.66}
            fill={theme.bgFill}
            fillOpacity="0.9"
            stroke={theme.primaryStroke}
            strokeWidth={4.5}
          />
        ) : (
          <rect
            x={start}
            y={start}
            width={boxSize}
            height={boxSize}
            fill={theme.bgFill}
            fillOpacity={minimalistFrame ? "0.82" : "0.94"}
            stroke={theme.primaryStroke}
            strokeWidth={minimalistFrame ? 3.2 : 6.8 * theme.strokeScale}
          />
        )}

        {!useHebrewKamea ? (
          <g>
            {abraRows.map((row, rIdx) =>
              row.map((letter, cIdx) => {
                const x = start + cIdx * cellSize;
                const y = start + rIdx * cellSize;
                const isBorder = rIdx === 0 || rIdx === abraDim - 1;
                return (
                  <g key={`${rIdx}-${cIdx}`}>
                    {!minimalistFrame && (
                      <rect
                        x={x}
                        y={y}
                        width={cellSize}
                        height={cellSize}
                        fill="none"
                        stroke={theme.primaryStroke}
                        strokeWidth="1.8"
                        opacity={circularFrame ? "0.25" : "0.4"}
                      />
                    )}
                    <text
                      x={x + cellSize / 2}
                      y={y + cellSize / 2 + 3}
                      fill={isBorder ? theme.accentGlow : theme.textColor}
                      fontSize={abraDim > 7 ? (boxSize < 560 ? 32 : 40) : boxSize < 560 ? 40 : 48}
                      fontFamily={useMagiScript ? "IM Fell English, serif" : "Cinzel, serif"}
                      fontWeight={isBorder ? "700" : "600"}
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {letter}
                    </text>
                  </g>
                );
              })
            )}
          </g>
        ) : (
          <g>
            {kameaGrid.map((row, rIdx) =>
              row.map((val, cIdx) => {
                const x = start + cIdx * kCell;
                const y = start + rIdx * kCell;
                return (
                  <g key={`${rIdx}-${cIdx}`}>
                    {!minimalistFrame && (
                      <rect
                        x={x}
                        y={y}
                        width={kCell}
                        height={kCell}
                        fill="none"
                        stroke={theme.secondaryStroke}
                        strokeWidth="1.8"
                        opacity={circularFrame ? "0.25" : "0.4"}
                      />
                    )}
                    <text
                      x={x + kCell / 2}
                      y={y + kCell / 2 + 3}
                      fill={theme.textColor}
                      fontSize={kameaN > 7 ? 26 : kameaN > 5 ? 32 : 40}
                      fontFamily="Cormorant Garamond, serif"
                      fontWeight="600"
                      textAnchor="middle"
                      dominantBaseline="central"
                    >
                      {useMagiScript ? toHebrewNumber(val) : val}
                    </text>
                  </g>
                );
              })
            )}
          </g>
        )}

        <circle cx="1500" cy="1500" r="8" fill={theme.accentGlow} opacity="0.65" />
      </g>
    );
  };

  // Fixed stars list
  const starVectors = [
    { name: "SIRIUS 14°20' CAN", deg: 104.33, color: "#FFCC00", stone: "Beryl" },
    { name: "CAPELLA 21°51' GEM", deg: 81.85, color: "#FF8800", stone: "Sapphire" },
    { name: "VEGA 15°19' CAP", deg: 285.32, color: "#00CCFF", stone: "Chrysolite" },
  ];

  // 4 Spirit Council items for Quadrant / Intercardinal layouts
  const fourSpirits = spiritRetinue
    ? [
        { role: "I. LOGICAL PRIMARY", name: spiritRetinue.logicalPrimary.name, sub: spiritRetinue.logicalPrimary.rank },
        { role: "II. SIRIUS GATE ANCHOR", name: spiritRetinue.siriusGateAnchor.name, sub: "14°20' Cancer Gate" },
        { role: "III. ABSTRACT OPERATOR", name: spiritRetinue.abstractTranspersonal.name, sub: spiritRetinue.abstractTranspersonal.rank },
        { role: "IV. TRI-NODAL WEAVER", name: spiritRetinue.triNodalWeaver.name, sub: "Crossroads Synthesis" },
      ]
    : [
        { role: "I. TUTELARY SPIRIT", name: archetype.stellaSpirit.name, sub: archetype.stellaSpirit.rank },
        { role: "II. SIRIUS ANCHOR", name: "Nocoriel / Sirius", sub: "14°20' Cancer Gate" },
        { role: "III. INTELLIGENCE", name: planetInfo.assiahIntelligence, sub: `Val ${planetInfo.intelligenceValue}` },
        { role: "IV. ORISHA GATE", name: archetype.orisha, sub: archetype.oduPrimary },
      ];

  // ============================================================================
  // PERSPECTIVE 1: OCCULT MINIMALISM (The Architectural Law Perspective)
  // ============================================================================
  if (aesthetic === "OCCULT MINIMALISM") {
    return (
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width="3000"
        height="3000"
        viewBox="0 0 3000 3000"
        className="w-full h-auto max-w-[660px] mx-auto border border-[#2a1e0d] bg-[#060504] shadow-2xl"
      >
        <defs>
          <radialGradient id="minGroundGrad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#0d0a07" />
            <stop offset="100%" stopColor="#050403" />
          </radialGradient>
          <path
            id="minOuterArc"
            d="M 1500, 1500 m -1295, 0 a 1295,1295 0 1,1 2590,0 a 1295,1295 0 1,1 -2590,0"
          />
          <path
            id="minInnerArc"
            d="M 1500, 1500 m -815, 0 a 815,815 0 1,1 1630,0 a 815,815 0 1,1 -1630,0"
          />
        </defs>

        {/* LAYER 1: GROUND — Ultra-clean architectural hairline & corner L-brackets */}
        {visibleLayers.GROUND && (
          <g id="LAYER_1_GROUND">
            <rect x="0" y="0" width="3000" height="3000" fill="url(#minGroundGrad)" />
            <rect
              x="140"
              y="140"
              width="2720"
              height="2720"
              fill="none"
              stroke={theme.primaryStroke}
              strokeWidth="2.5"
              opacity="0.45"
            />
            {/* Minimalist architectural corner L-ticks */}
            {[
              [140, 140, 1, 1],
              [2860, 140, -1, 1],
              [140, 2860, 1, -1],
              [2860, 2860, -1, -1],
            ].map(([x, y, dx, dy], i) => (
              <g key={i}>
                <line x1={x} y1={y} x2={x + dx * 90} y2={y} stroke={theme.accentGlow} strokeWidth="6" />
                <line x1={x} y1={y} x2={x} y2={y + dy * 90} stroke={theme.accentGlow} strokeWidth="6" />
                <circle cx={x + dx * 36} cy={y + dy * 36} r="5" fill={theme.primaryStroke} />
              </g>
            ))}
          </g>
        )}

        {/* LAYER 2: MATRIX — Simplified 4-Cardinal Horizon Ticks & 3 Pure Behenian Vectors */}
        {visibleLayers.MATRIX && (
          <g id="LAYER_2_MATRIX">
            {/* Only 12 subtle outer horizon degree ticks at R=1260..1310 (leaving wide void clear) */}
            {ARCHEOMETER_DB.map((sector, idx) => {
              const rad = ((sector.posDeg - 90) * Math.PI) / 180;
              const x1 = 1500 + 1250 * Math.cos(rad);
              const y1 = 1500 + 1250 * Math.sin(rad);
              const x2 = 1500 + 1285 * Math.cos(rad);
              const y2 = 1500 + 1285 * Math.sin(rad);
              const tx = 1500 + 1345 * Math.cos(rad);
              const ty = 1500 + 1345 * Math.sin(rad);
              return (
                <g key={idx}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={theme.primaryStroke} strokeWidth="2.5" opacity="0.55" />
                  <text
                    x={tx}
                    y={ty}
                    fill={theme.primaryStroke}
                    fontSize="26"
                    fontFamily="JetBrains Mono, monospace"
                    textAnchor="middle"
                    dominantBaseline="central"
                    opacity="0.65"
                  >
                    {useMagiScript ? sector.magi : sector.hebrew}
                  </text>
                </g>
              );
            })}

            {/* 3 Hairline Fixed Star Rays terminating cleanly at outer ring R=1250 */}
            {starVectors.map((star, idx) => {
              const rad = ((star.deg - 90) * Math.PI) / 180;
              const x1 = 1500 + 760 * Math.cos(rad);
              const y1 = 1500 + 760 * Math.sin(rad);
              const x2 = 1500 + 1250 * Math.cos(rad);
              const y2 = 1500 + 1250 * Math.sin(rad);
              return (
                <g key={idx}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={star.color}
                    strokeWidth="2.5"
                    strokeDasharray="8 14"
                    opacity="0.75"
                  />
                  <circle cx={x2} cy={y2} r="9" fill={star.color} />
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 3: CIRCLE — Two widely separated hairline rings creating a 490px negative-space void */}
        {visibleLayers.CIRCLE && (
          <g id="LAYER_3_CIRCLE">
            <circle cx="1500" cy="1500" r="1250" fill="none" stroke={theme.primaryStroke} strokeWidth="3.5" />
            <circle
              cx="1500"
              cy="1500"
              r="1020"
              fill="none"
              stroke={theme.primaryStroke}
              strokeWidth="1.5"
              strokeDasharray="6 18"
              opacity="0.45"
            />
            <circle cx="1500" cy="1500" r="760" fill="none" stroke={theme.primaryStroke} strokeWidth="3.5" />
          </g>
        )}

        {/* LAYER 4: SEAL — Uncluttered Single Primary Seal (R=760 px) */}
        {visibleLayers.SEAL && (
          <g id="LAYER_4_SEAL">
            {renderSealShape(archetype.sealGeometry, 760, theme.primaryStroke, 5.5, false)}
          </g>
        )}

        {/* LAYER 5: SQUARE — Minimalist 500×500 Core with High Breathing Room */}
        {visibleLayers.SQUARE && <g id="LAYER_5_SQUARE">{renderMatrixCore(500, false, true)}</g>}

        {/* LAYER 6: TEXT — Whispering Wide-Tracked Perimeter Inscriptions */}
        {visibleLayers.TEXT && (
          <g id="LAYER_6_TEXT">
            <text
              fill={theme.textColor}
              fontSize="28"
              fontFamily="Cinzel, serif"
              letterSpacing="14px"
              opacity="0.85"
            >
              <textPath href="#minOuterArc" startOffset="6%">
                {`SOLUTION I · ARCHITECTURAL LAW · ${planetInfo.atziluthDivineName.toUpperCase()} · ${archetype.stellaSpirit.name.toUpperCase()} · V=${soiGematriaV || planetInfo.oemsValue}`}
              </textPath>
            </text>
            <text
              fill={theme.primaryStroke}
              fontSize="25"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="10px"
              opacity="0.75"
            >
              <textPath href="#minInnerArc" startOffset="12%">
                {`${election.dateISO} · ${election.recommendedHourCode.toUpperCase()} · ${archetype.orisha.toUpperCase()} · TONE ${planetInfo.tone} (${planetInfo.phoneme})`}
              </textPath>
            </text>
          </g>
        )}

        {/* LAYER 7: ACTIVATE — Frameless Margin Coordinates & Wide-Spread Odu Pillars */}
        {visibleLayers.ACTIVATE && (
          <g id="LAYER_7_ACTIVATE">
            <text x="1500" y="96" fill={theme.primaryStroke} fontSize="26" fontFamily="JetBrains Mono, monospace" letterSpacing="6px" textAnchor="middle">
              NORTH · N.NODE ARIES 08°48&apos; · CAPRICORN ASC 19°50&apos;
            </text>
            <text x="1500" y="2922" fill="#00FFAA" fontSize="26" fontFamily="JetBrains Mono, monospace" letterSpacing="6px" textAnchor="middle">
              SOUTH · SIRIUS GATE CANCER 14°20&apos; · MERCURY/MARS CONJUNCTION
            </text>
            <g transform="translate(2915, 1500) rotate(90)">
              <text x="0" y="0" fill="#FFAA44" fontSize="26" fontFamily="JetBrains Mono, monospace" letterSpacing="6px" textAnchor="middle">
                EAST · SUN/CAPELLA GEMINI 20°38&apos;
              </text>
            </g>
            <g transform="translate(85, 1500) rotate(-90)">
              <text x="0" y="0" fill="#44DDFF" fontSize="26" fontFamily="JetBrains Mono, monospace" letterSpacing="6px" textAnchor="middle">
                WEST · MOON/URANUS SAGITTARIUS 24°07&apos;
              </text>
            </g>

            {/* Spread Odu Binary Pillars far out into the negative-space void at X=490 and X=2510 */}
            {renderOduLeg(archetype.oduSecondaryPattern, 490, 1435, 1.25, theme.primaryStroke)}
            {renderOduLeg(archetype.oduPattern, 2510, 1435, 1.25, theme.primaryStroke)}
            <text x="490" y="1635" fill={theme.textColor} fontSize="22" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
              ODU II
            </text>
            <text x="2510" y="1635" fill={theme.textColor} fontSize="22" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
              {archetype.oduPrimary.toUpperCase()}
            </text>
          </g>
        )}
      </svg>
    );
  }

  // ============================================================================
  // PERSPECTIVE 2: SURREAL MYSTICISM (The Sirius Stellar Astrolabe Perspective)
  // ============================================================================
  if (aesthetic === "SURREAL MYSTICISM") {
    return (
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width="3000"
        height="3000"
        viewBox="0 0 3000 3000"
        className="w-full h-auto max-w-[660px] mx-auto border border-[#2a1e0d] bg-[#060812] shadow-2xl"
      >
        <defs>
          <radialGradient id="stellarGroundGrad" cx="50%" cy="50%" r="58%">
            <stop offset="0%" stopColor="#131c38" />
            <stop offset="65%" stopColor="#080c1a" />
            <stop offset="100%" stopColor="#04050b" />
          </radialGradient>
          <path
            id="stellarOuterPath"
            d="M 1500, 1500 m -1165, 0 a 1165,1165 0 1,1 2330,0 a 1165,1165 0 1,1 -2330,0"
          />
        </defs>

        {/* LAYER 1: GROUND — Octagonal Celestial Planisphere Bezel */}
        {visibleLayers.GROUND && (
          <g id="LAYER_1_GROUND">
            <rect x="0" y="0" width="3000" height="3000" fill="url(#stellarGroundGrad)" />
            <polygon
              points={getPolygonPoints(1500, 1500, 1420, 8, 22.5)}
              fill="none"
              stroke={theme.primaryStroke}
              strokeWidth="6"
              opacity="0.75"
            />
            <polygon
              points={getPolygonPoints(1500, 1500, 1390, 8, 22.5)}
              fill="none"
              stroke={theme.secondaryStroke}
              strokeWidth="2.5"
              opacity="0.45"
            />
          </g>
        )}

        {/* LAYER 2: MATRIX — Asymmetric Behenian Fixed-Star Triangulation Web */}
        {visibleLayers.MATRIX && (
          <g id="LAYER_2_MATRIX">
            {/* Connect Sirius (104.33°), Capella (81.85°), and Vega (285.32°) into a Great Cosmic Triangle */}
            {(() => {
              const pts = starVectors.map((s) => {
                const rad = ((s.deg - 90) * Math.PI) / 180;
                return {
                  ...s,
                  x: 1500 + 1230 * Math.cos(rad),
                  y: 1500 + 1230 * Math.sin(rad),
                };
              });
              return (
                <g>
                  <polygon
                    points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
                    fill={theme.secondaryStroke}
                    fillOpacity="0.05"
                    stroke="#00CCFF"
                    strokeWidth="4"
                    strokeDasharray="16 10"
                  />
                  {pts.map((p, idx) => (
                    <g key={idx}>
                      <line
                        x1="1500"
                        y1="1500"
                        x2={p.x}
                        y2={p.y}
                        stroke={p.color}
                        strokeWidth="6.5"
                        opacity="0.85"
                      />
                      {/* Astrolabe Star Reticle */}
                      <circle cx={p.x} cy={p.y} r="44" fill="#060812" stroke={p.color} strokeWidth="4.5" />
                      <circle cx={p.x} cy={p.y} r="14" fill={p.color} />
                      <text
                        x={p.x}
                        y={p.y - 62}
                        fill={p.color}
                        fontSize="28"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        ★ {p.name} ({p.stone.toUpperCase()})
                      </text>
                    </g>
                  ))}
                </g>
              );
            })()}
          </g>
        )}

        {/* LAYER 3: CIRCLE — Eccentric Planisphere Rings */}
        {visibleLayers.CIRCLE && (
          <g id="LAYER_3_CIRCLE">
            <circle cx="1500" cy="1500" r="1230" fill="none" stroke={theme.primaryStroke} strokeWidth="6" />
            {/* Eccentric shifted astral ring aligned toward Sirius */}
            <circle
              cx="1545"
              cy="1515"
              r="980"
              fill="none"
              stroke="#00CCFF"
              strokeWidth="3.5"
              strokeDasharray="20 12"
              opacity="0.7"
            />
            <circle cx="1500" cy="1500" r="760" fill="none" stroke={theme.primaryStroke} strokeWidth="4" />
          </g>
        )}

        {/* LAYER 4: SEAL — Rotated to Lock onto Sirius Gate Axis (104.33°) */}
        {visibleLayers.SEAL && (
          <g id="LAYER_4_SEAL">
            {renderSealShape(archetype.sealGeometry, 760, theme.primaryStroke, 8, false, 14.33)}
            {renderSealShape(archetype.secondaryGeometry, 1080, "#00CCFF", 4, true, -14.33)}
          </g>
        )}

        {/* LAYER 5: SQUARE & VERTICAL CELESTIAL PILLAR (X=1500: Y=520 → Y=1500 → Y=2340) */}
        {visibleLayers.SQUARE && (
          <g id="LAYER_5_SQUARE">
            {/* Vertical Pillar Axis Line */}
            <line x1="1500" y1="360" x2="1500" y2="2640" stroke={theme.accentGlow} strokeWidth="4" strokeDasharray="10 10" opacity="0.6" />
            {renderMatrixCore(560, false, false)}
            {/* Top Pillar Crown: Primary Odu */}
            <rect x="1390" y="450" width="220" height="220" fill="#060812" stroke={theme.accentGlow} strokeWidth="3.5" />
            {renderOduLeg(archetype.oduPattern, 1500, 495, 1.15, theme.accentGlow)}
            <text x="1500" y="425" fill={theme.accentGlow} fontSize="26" fontFamily="Cinzel, serif" textAnchor="middle">
              CROWN GATE · {archetype.oduPrimary.toUpperCase()}
            </text>
            {/* Bottom Pillar Anchor: Secondary Odu */}
            <rect x="1390" y="2330" width="220" height="220" fill="#060812" stroke="#00CCFF" strokeWidth="3.5" />
            {renderOduLeg(archetype.oduSecondaryPattern, 1500, 2375, 1.15, "#00CCFF")}
            <text x="1500" y="2595" fill="#00CCFF" fontSize="26" fontFamily="Cinzel, serif" textAnchor="middle">
              NADIR ANCHOR · SIRIUS 14°20&apos; GATE
            </text>
          </g>
        )}

        {/* LAYER 6: TEXT — Celestial Horizon Inscription */}
        {visibleLayers.TEXT && (
          <g id="LAYER_6_TEXT">
            <text fill={theme.textColor} fontSize="34" fontFamily="Cinzel, serif" letterSpacing="9px">
              <textPath href="#stellarOuterPath" startOffset="3%">
                {`★ SOLUTION II: SIRIUS STELLAR ASTROLABE ★ ${planetInfo.atziluthDivineName.toUpperCase()} ★ ${archetype.orisha.toUpperCase()} ★ ${election.dateISO} (${election.recommendedHourCode.toUpperCase()}) ★`}
              </textPath>
            </text>
          </g>
        )}

        {/* LAYER 7: ACTIVATE — 4 Intercardinal Spirit Council Sanctuaries in the 4 Corners */}
        {visibleLayers.ACTIVATE && (
          <g id="LAYER_7_ACTIVATE">
            {[
              { x: 430, y: 430, sp: fourSpirits[0], color: "#FFCC00" },
              { x: 2570, y: 430, sp: fourSpirits[1], color: "#00FFAA" },
              { x: 430, y: 2570, sp: fourSpirits[2], color: "#00CCFF" },
              { x: 2570, y: 2570, sp: fourSpirits[3], color: "#FF8800" },
            ].map((node, i) => (
              <g key={i} transform={`translate(${node.x}, ${node.y})`}>
                <circle cx="0" cy="0" r="195" fill="#080c1a" stroke={node.color} strokeWidth="4.5" />
                <polygon points={getPolygonPoints(0, 0, 170, 6, 0)} fill="none" stroke={node.color} strokeWidth="2" opacity="0.5" />
                <text x="0" y="-42" fill={node.color} fontSize="22" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                  {node.sp.role}
                </text>
                <text x="0" y="8" fill="#f4e6c8" fontSize="34" fontFamily="Cinzel, serif" fontWeight="700" textAnchor="middle">
                  {node.sp.name}
                </text>
                <text x="0" y="52" fill="#8b7355" fontSize="22" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                  {node.sp.sub}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    );
  }

  // ============================================================================
  // PERSPECTIVE 3: SOFT ASTRAL (The Lunar-Harmonic 8-Officer Oracle Perspective)
  // ============================================================================
  if (aesthetic === "SOFT ASTRAL") {
    const officersToRender = soiOfficers && soiOfficers.length === 8
      ? soiOfficers.map((o) => ({ rank: o.rank, num: o.number, angel: o.angelHebrew }))
      : fallbackOfficers.map((o) => ({ rank: o.rank, num: o.number, angel: o.angelHebrew }));

    return (
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width="3000"
        height="3000"
        viewBox="0 0 3000 3000"
        className="w-full h-auto max-w-[660px] mx-auto border border-[#2a1e0d] bg-[#070a14] shadow-2xl"
      >
        <defs>
          <radialGradient id="astralGroundGrad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#16223b" />
            <stop offset="65%" stopColor="#090e1c" />
            <stop offset="100%" stopColor="#04060c" />
          </radialGradient>
          <path
            id="astralInnerArc"
            d="M 1500, 1500 m -830, 0 a 830,830 0 1,1 1660,0 a 830,830 0 1,1 -1660,0"
          />
        </defs>

        {/* LAYER 1: GROUND — Open Astral Field with 4 Crescent Corner Clasps (No Box Frame) */}
        {visibleLayers.GROUND && (
          <g id="LAYER_1_GROUND">
            <rect x="0" y="0" width="3000" height="3000" fill="url(#astralGroundGrad)" />
            <circle cx="1500" cy="1500" r="1390" fill="none" stroke={theme.primaryStroke} strokeWidth="2.5" opacity="0.35" />
            {[
              [260, 260, -45],
              [2740, 260, 45],
              [260, 2740, -135],
              [2740, 2740, 135],
            ].map(([cx, cy, rot], idx) => (
              <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
                <path
                  d="M -70 0 A 70 70 0 1 1 70 0 A 52 70 0 1 0 -70 0 Z"
                  fill="none"
                  stroke={theme.secondaryStroke}
                  strokeWidth="3.5"
                  opacity="0.7"
                />
              </g>
            ))}
          </g>
        )}

        {/* LAYER 2: MATRIX — 8 Orbital SOI Officer Medallions at R=1120 px (Every 45°) */}
        {visibleLayers.MATRIX && (
          <g id="LAYER_2_MATRIX">
            <circle
              cx="1500"
              cy="1500"
              r="1120"
              fill="none"
              stroke={theme.primaryStroke}
              strokeWidth="2.5"
              strokeDasharray="10 16"
              opacity="0.5"
            />
            {officersToRender.map((off, idx) => {
              const angleDeg = -90 + idx * 45;
              const rad = (angleDeg * Math.PI) / 180;
              const ox = 1500 + 1120 * Math.cos(rad);
              const oy = 1500 + 1120 * Math.sin(rad);
              const isAdjusterOrOverseer = idx === 2 || idx === 7;
              return (
                <g key={idx} transform={`translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`}>
                  <line
                    x1="0"
                    y1="0"
                    x2={(-380 * Math.cos(rad)).toFixed(1)}
                    y2={(-380 * Math.sin(rad)).toFixed(1)}
                    stroke={isAdjusterOrOverseer ? theme.secondaryStroke : theme.primaryStroke}
                    strokeWidth="2"
                    opacity="0.35"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="128"
                    fill="#090e1c"
                    stroke={isAdjusterOrOverseer ? theme.secondaryStroke : theme.primaryStroke}
                    strokeWidth={isAdjusterOrOverseer ? "5" : "3"}
                  />
                  <circle cx="0" cy="0" r="112" fill="none" stroke={theme.accentGlow} strokeWidth="1.5" opacity="0.45" />
                  <text
                    x="0"
                    y="-38"
                    fill={isAdjusterOrOverseer ? theme.secondaryStroke : theme.accentGlow}
                    fontSize="21"
                    fontFamily="JetBrains Mono, monospace"
                    textAnchor="middle"
                  >
                    O{idx + 1} · {off.rank.toUpperCase()}
                  </text>
                  <text
                    x="0"
                    y="8"
                    fill={theme.textColor}
                    fontSize="30"
                    fontFamily="Cinzel, serif"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {off.num.toLocaleString()}
                  </text>
                  <text
                    x="0"
                    y="46"
                    fill="#82ccdd"
                    fontSize="20"
                    fontFamily="JetBrains Mono, monospace"
                    textAnchor="middle"
                  >
                    ANG: {off.angel.toLocaleString()}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 3: CIRCLE — Open Breathing Crescent Containment Arcs */}
        {visibleLayers.CIRCLE && (
          <g id="LAYER_3_CIRCLE">
            {/* Upper & Lower Open Crescent Arcs at R=890 px */}
            <path
              d="M 640 1260 A 890 890 0 0 1 2360 1260"
              fill="none"
              stroke={theme.primaryStroke}
              strokeWidth="6"
            />
            <path
              d="M 2360 1740 A 890 890 0 0 1 640 1740"
              fill="none"
              stroke={theme.secondaryStroke}
              strokeWidth="6"
            />
            <circle cx="1500" cy="1500" r="720" fill="none" stroke={theme.primaryStroke} strokeWidth="3" opacity="0.65" />
          </g>
        )}

        {/* LAYER 4: SEAL — Harmonic Seal (R=720 px) & Inner Crescent */}
        {visibleLayers.SEAL && (
          <g id="LAYER_4_SEAL">
            {renderSealShape(archetype.sealGeometry, 720, theme.primaryStroke, 6.5, false)}
            {renderSealShape("Crescent", 540, theme.secondaryStroke, 3.5, true)}
          </g>
        )}

        {/* LAYER 5: SQUARE — Circularly Enclosed Round-Table Matrix (No Harsh Square Box) */}
        {visibleLayers.SQUARE && <g id="LAYER_5_SQUARE">{renderMatrixCore(460, true, true)}</g>}

        {/* LAYER 6: TEXT — Harmonic Sonic & Lunar Invocation */}
        {visibleLayers.TEXT && (
          <g id="LAYER_6_TEXT">
            <text fill={theme.textColor} fontSize="31" fontFamily="Cormorant Garamond, serif" letterSpacing="8px">
              <textPath href="#astralInnerArc" startOffset="4%">
                {`☾ SOLUTION III: LUNAR-HARMONIC 8-OFFICER ORACLE · TONE ${planetInfo.tone} (${planetInfo.phoneme}) · ${planetInfo.briahArchangel.toUpperCase()} · ${archetype.orisha.toUpperCase()} ☽`}
              </textPath>
            </text>
          </g>
        )}

        {/* LAYER 7: ACTIVATE — Floating Lunar Nodes & Odu Wings at East/West */}
        {visibleLayers.ACTIVATE && (
          <g id="LAYER_7_ACTIVATE">
            {renderOduLeg(archetype.oduSecondaryPattern, 730, 1435, 1.1, theme.accentGlow)}
            {renderOduLeg(archetype.oduPattern, 2270, 1435, 1.1, theme.secondaryStroke)}
            <text x="1500" y="130" fill={theme.textColor} fontSize="28" fontFamily="Cinzel, serif" letterSpacing="6px" textAnchor="middle">
              ☽ SAGITTARIUS 24°07&apos; MOON-URANUS HARMONIC GATE · V_SOI = {soiGematriaV || planetInfo.oemsValue} ☾
            </text>
            <text x="1500" y="2890" fill={theme.secondaryStroke} fontSize="28" fontFamily="Cinzel, serif" letterSpacing="6px" textAnchor="middle">
              ✦ SIRIUS 14°20&apos; CANCER · {election.dateISO} ({election.recommendedHourCode.toUpperCase()}) · {archetype.oduPrimary.toUpperCase()} ✦
            </text>
          </g>
        )}
      </svg>
    );
  }

  // ============================================================================
  // PERSPECTIVE 4: INFERNAL BAROQUE (The Chthonic Crossroads Quadrant Perspective)
  // ============================================================================
  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      width="3000"
      height="3000"
      viewBox="0 0 3000 3000"
      className="w-full h-auto max-w-[660px] mx-auto border border-[#2a1e0d] bg-[#0b0303] shadow-2xl"
    >
      <defs>
        <radialGradient id="baroqueGroundGrad" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#240808" />
          <stop offset="65%" stopColor="#0e0303" />
          <stop offset="100%" stopColor="#050101" />
        </radialGradient>
        <path
          id="baroqueCenterRing"
          d="M 1500, 1500 m -895, 0 a 895,895 0 1,1 1790,0 a 895,895 0 1,1 -1790,0"
        />
      </defs>

      {/* LAYER 1: GROUND — Double-Struck Baroque Fortress Frame */}
      {visibleLayers.GROUND && (
        <g id="LAYER_1_GROUND">
          <rect x="0" y="0" width="3000" height="3000" fill="url(#baroqueGroundGrad)" />
          <rect x="76" y="76" width="2848" height="2848" fill="none" stroke={theme.primaryStroke} strokeWidth="10" />
          <rect x="104" y="104" width="2792" height="2792" fill="none" stroke={theme.secondaryStroke} strokeWidth="4" />
        </g>
      )}

      {/* LAYER 2: MATRIX — Monumental 4-Way Crossroads Axis Dividing 4 Quadrants */}
      {visibleLayers.MATRIX && (
        <g id="LAYER_2_MATRIX">
          {/* Vertical & Horizontal Crossroads Axes (Esu / Ogún 4-Way Road) */}
          <line x1="1500" y1="104" x2="1500" y2="2896" stroke={theme.secondaryStroke} strokeWidth="8" opacity="0.65" />
          <line x1="104" y1="1500" x2="2896" y2="1500" stroke={theme.secondaryStroke} strokeWidth="8" opacity="0.65" />
          <line x1="1500" y1="104" x2="1500" y2="2896" stroke={theme.primaryStroke} strokeWidth="28" opacity="0.15" />
          <line x1="104" y1="1500" x2="2896" y2="1500" stroke={theme.primaryStroke} strokeWidth="28" opacity="0.15" />

          {/* Diagonal Sirius / Capella / Vega Crossroads Rays */}
          {starVectors.map((star, idx) => {
            const rad = ((star.deg - 90) * Math.PI) / 180;
            const x2 = 1500 + 960 * Math.cos(rad);
            const y2 = 1500 + 960 * Math.sin(rad);
            return (
              <line
                key={idx}
                x1="1500"
                y1="1500"
                x2={x2}
                y2={y2}
                stroke={star.color}
                strokeWidth="4.5"
                strokeDasharray="14 10"
                opacity="0.7"
              />
            );
          })}
        </g>
      )}

      {/* LAYER 3: CIRCLE — Double-Struck Central Crossroads Containment Ring (R=960 & R=840) */}
      {visibleLayers.CIRCLE && (
        <g id="LAYER_3_CIRCLE">
          <circle cx="1500" cy="1500" r="960" fill="#0b0303" fillOpacity="0.6" stroke={theme.primaryStroke} strokeWidth="11" />
          <circle cx="1500" cy="1500" r="840" fill="none" stroke={theme.secondaryStroke} strokeWidth="5.5" />
          <circle
            cx="1500"
            cy="1500"
            r="780"
            fill="none"
            stroke={theme.primaryStroke}
            strokeWidth="4"
            strokeDasharray="22 10"
          />
        </g>
      )}

      {/* LAYER 4: SEAL — Double-Struck Baroque Seal at the Crossroads Center */}
      {visibleLayers.SEAL && (
        <g id="LAYER_4_SEAL">
          {renderSealShape(archetype.sealGeometry, 780, theme.secondaryStroke, 11, false)}
          {renderSealShape(archetype.secondaryGeometry, 610, theme.primaryStroke, 6.5, false)}
        </g>
      )}

      {/* LAYER 5: SQUARE — Heavy Obsidian-and-Gold Crossroads Core (520 × 520 px) */}
      {visibleLayers.SQUARE && <g id="LAYER_5_SQUARE">{renderMatrixCore(520, false, false)}</g>}

      {/* LAYER 6: TEXT — Crossroads Ring Inscription */}
      {visibleLayers.TEXT && (
        <g id="LAYER_6_TEXT">
          <text fill={theme.secondaryStroke} fontSize="34" fontFamily="Cinzel, serif" fontWeight="700" letterSpacing="7px">
            <textPath href="#baroqueCenterRing" startOffset="2%">
              {`✠ SOLUTION IV: CHTHONIC CROSSROADS SEAL ✠ ${planetInfo.atziluthDivineName.toUpperCase()} ✠ ${archetype.orisha.toUpperCase()} ✠ ADJUSTER 8V=${planetInfo.oemsAdjuster8V} ✠`}
            </textPath>
          </text>
        </g>
      )}

      {/* LAYER 7: ACTIVATE — 4 Open Quadrant Tablets (NW, NE, SW, SE) + Cardinal Road Gates */}
      {visibleLayers.ACTIVATE && (
        <g id="LAYER_7_ACTIVATE">
          {/* 4 Distinct Quadrant Tablets in the 4 Quarters of the Crossroads */}
          {[
            {
              qx: 540,
              qy: 480,
              title: "NW QUADRANT · LOGICAL AUTHORITY",
              spirit: fourSpirits[0].name,
              sub: `${fourSpirits[0].sub} · ${planetInfo.briahArchangel}`,
              odu: archetype.oduPattern,
            },
            {
              qx: 2460,
              qy: 480,
              title: "NE QUADRANT · SIRIUS GATE ANCHOR",
              spirit: fourSpirits[1].name,
              sub: `Sirius 14°20' Cancer · Stone: Beryl`,
              odu: archetype.oduSecondaryPattern,
            },
            {
              qx: 540,
              qy: 2520,
              title: "SW QUADRANT · ABSTRACT OPERATOR",
              spirit: fourSpirits[2].name,
              sub: `Tone ${planetInfo.tone} (${planetInfo.phoneme}) · ${archetype.abramelinName}`,
              odu: archetype.oduSecondaryPattern,
            },
            {
              qx: 2460,
              qy: 2520,
              title: "SE QUADRANT · TRI-NODAL WEAVER",
              spirit: fourSpirits[3].name,
              sub: `SOI V=${soiGematriaV || planetInfo.oemsValue} · ${election.dateISO}`,
              odu: archetype.oduPattern,
            },
          ].map((quad, idx) => (
            <g key={idx} transform={`translate(${quad.qx}, ${quad.qy})`}>
              <rect
                x="-340"
                y="-190"
                width="680"
                height="380"
                fill="#120404"
                stroke={theme.secondaryStroke}
                strokeWidth="5"
              />
              <rect
                x="-324"
                y="-174"
                width="648"
                height="348"
                fill="none"
                stroke={theme.primaryStroke}
                strokeWidth="2.5"
              />
              <text x="-40" y="-105" fill={theme.primaryStroke} fontSize="22" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                {quad.title}
              </text>
              <text x="-40" y="-25" fill={theme.secondaryStroke} fontSize="42" fontFamily="Cinzel, serif" fontWeight="700" textAnchor="middle">
                {quad.spirit}
              </text>
              <text x="-40" y="35" fill="#e8d5a8" fontSize="23" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
                {quad.sub}
              </text>
              <text x="-40" y="105" fill={theme.accentGlow} fontSize="24" fontFamily="Cinzel, serif" textAnchor="middle">
                ODU: {archetype.oduPrimary.toUpperCase()} · {archetype.orisha.toUpperCase()}
              </text>
              {/* Odu Binary Pillar inside right side of each quadrant tablet */}
              {renderOduLeg(quad.odu, 245, -65, 1.05, theme.secondaryStroke)}
            </g>
          ))}

          {/* 4 Cardinal Crossroads Gate Badges on the X=1500 / Y=1500 Axes */}
          <g transform="translate(1500, 195)">
            <rect x="-290" y="-42" width="580" height="84" fill="#0b0303" stroke={theme.primaryStroke} strokeWidth="4.5" />
            <text x="0" y="8" fill={theme.secondaryStroke} fontSize="26" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
              NORTH GATE · ARIES 08°48&apos; N.NODE
            </text>
          </g>
          <g transform="translate(1500, 2805)">
            <rect x="-290" y="-42" width="580" height="84" fill="#0b0303" stroke={theme.primaryStroke} strokeWidth="4.5" />
            <text x="0" y="8" fill="#00FFAA" fontSize="26" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
              SOUTH GATE · SIRIUS 14°20&apos; CAN
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};
