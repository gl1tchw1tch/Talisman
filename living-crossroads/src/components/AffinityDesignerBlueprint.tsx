import React, { useState } from "react";
import {
  IntentArchetype,
  EvaluatedElectionDay,
  PLANET_CORRESPONDENCES,
  ARCHEOMETER_DB,
  PLANETARY_DOUBLE_LETTERS,
} from "../data/grimoireData";
import { AestheticMode, AESTHETIC_SOLUTIONS } from "./TalismanVectorCanvas";
import { VoiceSynthesisButton } from "./VoiceSynthesisButton";
import { Check, Copy, Sliders, FileCode } from "lucide-react";

interface AffinityDesignerBlueprintProps {
  archetype: IntentArchetype;
  election: EvaluatedElectionDay;
  aesthetic: AestheticMode;
  exportFilename: string;
  useMagiScript: boolean;
  useHebrewKamea: boolean;
}

export const AffinityDesignerBlueprint: React.FC<AffinityDesignerBlueprintProps> = ({
  archetype,
  election,
  aesthetic,
  exportFilename,
  useMagiScript,
  useHebrewKamea,
}) => {
  const [copiedStep, setCopiedStep] = useState<string | null>(null);

  const planetInfo = PLANET_CORRESPONDENCES[archetype.planet] || PLANET_CORRESPONDENCES.Mercury;
  const archRow = ARCHEOMETER_DB.find((r) => r.sign === planetInfo.primarySign) || ARCHEOMETER_DB[2];
  const doubleLetter = PLANETARY_DOUBLE_LETTERS[archetype.planet] || PLANETARY_DOUBLE_LETTERS.Mercury;
  const solutionMeta = AESTHETIC_SOLUTIONS[aesthetic];

  const strokeScale =
    aesthetic === "INFERNAL BAROQUE"
      ? 1.35
      : aesthetic === "SURREAL MYSTICISM"
      ? 1.1
      : aesthetic === "SOFT ASTRAL"
      ? 0.9
      : 0.85;

  const primaryStrokeHex =
    aesthetic === "INFERNAL BAROQUE"
      ? "#C92A2A"
      : aesthetic === "SOFT ASTRAL"
      ? "#C8D6E5"
      : aesthetic === "SURREAL MYSTICISM"
      ? "#F0C060"
      : "#D4A843";

  const secondaryStrokeHex = aesthetic === "INFERNAL BAROQUE" ? "#D4A843" : archRow.hex;

  const getPolygonSpec = (geometry: string): { tool: string; sides: number; rotation: string; notes: string } => {
    switch (geometry) {
      case "Triangle":
        return {
          tool: "Triangle Tool (or Polygon Tool)",
          sides: 3,
          rotation: "0° (Apex at X: 1500 px, Y: 594 px)",
          notes: "Set Transform Anchor to Center (1500, 1500); W: 1569.2 px, H: 1359.0 px (Inscribed in R=906 px / D=1812 px circle).",
        };
      case "Square":
        return {
          tool: "Rectangle Tool / Polygon Tool",
          sides: 4,
          rotation: "45° (Diamond Orientation) or 0° Square",
          notes: "In Polygon Tool: Sides = 4, Curve = 0%, W: 1812 px, H: 1812 px centered at (1500, 1500).",
        };
      case "Pentagon":
        return {
          tool: "Polygon Tool + Star Tool",
          sides: 5,
          rotation: "0° (Top Vertex at Y: 594 px)",
          notes: "Outer Polygon: Sides = 5 (W: 1812 px, H: 1812 px). Nested Star Tool: Points = 5, Inner Radius = 38.2%.",
        };
      case "Hexagram":
        return {
          tool: "Polygon Tool (Duplicated & Flipped)",
          sides: 3,
          rotation: "Triangle A: 0° (Upward) · Triangle B: 180° (Downward)",
          notes: "Draw Polygon (Sides = 3, W: 1812 px, H: 1812 px at 1500, 1500), press Cmd/Ctrl+J to duplicate, then click 'Flip Vertical' in the Context Toolbar.",
        };
      case "Octagon":
        return {
          tool: "Polygon Tool + Double Star / Square Overlay",
          sides: 8,
          rotation: "22.5° (Flat top/bottom edges)",
          notes: "Outer Polygon: Sides = 8 (W: 1812 px, H: 1812 px, R: 22.5°). Inner octagram: two 4-sided polygons at R: 0° and R: 45°.",
        };
      case "Crescent":
        return {
          tool: "Crescent Tool",
          sides: 0,
          rotation: "0°",
          notes: "Select Crescent Tool from Shape flyout; set Left Curve = -85%, Right Curve = -62%, W: 1812 px, H: 1812 px at (1500, 1500).",
        };
      case "Circle":
      default:
        return {
          tool: "Ellipse Tool (M) + Donut Tool",
          sides: 0,
          rotation: "0°",
          notes: "Hold Shift+Cmd/Ctrl from (1500, 1500): Outer Ellipse W: 1812 px, H: 1812 px; Center Solar Point W: 217.4 px, H: 217.4 px.",
        };
    }
  };

  const primarySealSpec = getPolygonSpec(archetype.sealGeometry);
  const secondarySealSpec = getPolygonSpec(archetype.secondaryGeometry);

  const abraDim = archetype.abramelinSquare.length;
  const gridDim = useHebrewKamea ? planetInfo.kameaSize : abraDim;
  const cellPx = (708 / gridDim).toFixed(2);

  const outerRingString = `✦ ${planetInfo.atziluthDivineName.toUpperCase()} ✦ ${planetInfo.briahArchangel.toUpperCase()} (${planetInfo.briahValue}) ✦ ${planetInfo.assiahIntelligence.toUpperCase()} (${planetInfo.intelligenceValue}) ✦ ${archetype.stellaSpirit.name} ✦ PHONEME: ${planetInfo.phoneme} (TONE ${planetInfo.tone}) ✦`;
  const innerRingString = `ELECTION: ${election.dateISO} (${election.recommendedHourCode.toUpperCase()}) · SCORE ${election.dailyScore >= 0 ? "+" : ""}${election.dailyScore} · ${archetype.orisha.toUpperCase()} · ${archetype.abramelinName} · OEMS ADJUSTER ${planetInfo.oemsAdjuster8V}`;

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(id);
    setTimeout(() => setCopiedStep(null), 1800);
  };

  const fullWalkthroughAudioText = `Affinity Designer 2 Production Walkthrough for ${archetype.key} on a 3000 by 3000 pixel canvas using ${solutionMeta.solutionNumber}, ${solutionMeta.perspectiveTitle}. ${solutionMeta.spatialStrategy} Step Zero: In File, New, set Dimensions to 3000 by 3000 pixels, 300 DPI, RGB 16-bit, with center guides at 1500 pixels. Follow the seven-layer hierarchy from Ground through Activate and export via File, Export, SVG Digital High Quality as ${exportFilename}.`;

  return (
    <div className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2a1e0d] pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#d4a843]">
            Affinity Designer 2 (v2.5+) · {solutionMeta.solutionNumber}: {solutionMeta.perspectiveTitle} (3000 × 3000 px)
          </span>
          <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-0.5">
            Step-by-Step Affinity Designer 2 Construction Blueprint
          </h2>
          <p className="text-xs text-[#e8d5a8] mt-1 max-w-3xl">
            <strong className="text-[#d4a843]">Active Solution Layout ({aesthetic}):</strong> {solutionMeta.spatialStrategy}
          </p>
        </div>

        <VoiceSynthesisButton
          text={fullWalkthroughAudioText}
          label="Narrate Affinity Designer 2 Steps"
          voiceName="Fenrir"
          stylePrompt="Clear, precise technical CAD and occult master artisan instructor"
        />
      </div>

      {/* STEP 0: DOCUMENT SETUP, GUIDES & SWATCHES */}
      <div className="bg-[#070604] border border-[#2a1e0d] p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#2a1e0d] pb-2.5">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#d4a843]" />
            <h3 className="font-display text-base font-bold text-[#f0c060]">
              00. Document Setup (3000 × 3000 px), Guides Manager &amp; Global Swatches
            </h3>
          </div>
          <span className="text-xs font-mono-tabular text-[#8b7355]">File → New (Cmd/Ctrl + N)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5 border border-[#2a1e0d] p-3 bg-[#0f0b06]">
            <div className="text-[#d4a843] font-semibold uppercase tracking-wider">Canvas &amp; Color Profile</div>
            <div className="font-mono-tabular space-y-1 text-[#e8d5a8]">
              <div>Page Width / Height: <span className="text-[#f0c060]">3000 px × 3000 px</span></div>
              <div>DPI / Print Size: <span className="text-[#f0c060]">300 DPI (10&quot; × 10&quot; Archival)</span></div>
              <div>Color Format: <span className="text-[#f0c060]">RGB/16 · sRGB IEC61966-2.1</span></div>
              <div>Margins: <span className="text-[#f0c060]">72 px (All Sides)</span></div>
            </div>
          </div>

          <div className="space-y-1.5 border border-[#2a1e0d] p-3 bg-[#0f0b06]">
            <div className="text-[#d4a843] font-semibold uppercase tracking-wider">Guides &amp; Snapping (View → Guides)</div>
            <div className="font-mono-tabular space-y-1 text-[#e8d5a8]">
              <div>Horizontal Center Guide: <span className="text-[#f0c060]">1500 px (50%)</span></div>
              <div>Vertical Center Guide: <span className="text-[#f0c060]">1500 px (50%)</span></div>
              <div>Snapping: <span className="text-[#f0c060]">Snap to Object Geometry + Spread Midpoints</span></div>
              <div>Transform Panel: <span className="text-[#f0c060]">Set Anchor Point to Center (Middle Dot)</span></div>
            </div>
          </div>

          <div className="space-y-1.5 border border-[#2a1e0d] p-3 bg-[#0f0b06]">
            <div className="text-[#d4a843] font-semibold uppercase tracking-wider">Document Palette (Swatches Panel)</div>
            <div className="font-mono-tabular space-y-1 text-[#e8d5a8]">
              <div className="flex items-center justify-between">
                <span>Obsidian Ground:</span>
                <span className="text-[#f0c060]">#070604</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Primary Seal Stroke:</span>
                <span className="text-[#f0c060]">{primaryStrokeHex}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Archéomètre ({planetInfo.primarySign}):</span>
                <span style={{ color: secondaryStrokeHex }}>{secondaryStrokeHex}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Sirius / Natal Accent:</span>
                <span className="text-[#FFCC00]">#FFCC00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEVEN-LAYER AFFINITY DESIGNER 2 STACK INSTRUCTIONS */}
      <div className="space-y-4">
        <div className="text-xs uppercase tracking-wider text-[#d4a843]">
          Seven-Layer Affinity Designer 2 Stack (Create Bottom-to-Top via Layers Panel → Add Layer)
        </div>

        <div className="grid grid-cols-1 gap-4">
          {/* LAYER 1: GROUND */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 1 · GROUND (3000 × 3000 px Obsidian Field &amp; Perimeter Registration)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: Rectangle Tool (M) · Fill Tool (G) · Ellipse Tool (M)
              </span>
            </div>
            <ol className="list-decimal list-inside text-xs text-[#e8d5a8] space-y-1.5 font-mono-tabular">
              <li>
                Create Vector Layer named <span className="text-[#f0c060]">01_GROUND</span>. Select <strong>Rectangle Tool (M)</strong> and draw full canvas: <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px, W: 3000 px, H: 3000 px</span>.
              </li>
              <li>
                Select <strong>Fill Tool (G)</strong>, set Type to <strong>Elliptical</strong> from origin <span className="text-[#f0c060]">(1500, 1500)</span>: Stop 0% = <span className="text-[#f0c060]">{aesthetic === "INFERNAL BAROQUE" ? "#160707" : "#0C0906"}</span>, Stop 70% = <span className="text-[#f0c060]">#070604</span>, Stop 100% = <span className="text-[#f0c060]">#040302</span>.
              </li>
              <li>
                Draw Outer Border Rectangle: <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px, W: 2856 px, H: 2856 px</span> (72 px inset) · Fill: None · Stroke: <span className="text-[#f0c060]">{primaryStrokeHex}</span>, Width: <span className="text-[#f0c060]">{(6 * strokeScale).toFixed(1)} px</span> (Align Stroke to Center).
              </li>
              <li>
                Draw Inner Hairline Rectangle: <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px, W: 2796 px, H: 2796 px</span> (102 px inset) · Stroke: <span className="text-[#f0c060]">{secondaryStrokeHex}</span>, Width: <span className="text-[#f0c060]">3.0 px</span>, Opacity: <span className="text-[#f0c060]">45%</span>.
              </li>
              <li>
                Place 4 Corner Registration Crosshairs (Circle <span className="text-[#f0c060]">W: 84 px, H: 84 px</span> + 120 px orthogonal Pen lines) at exact coordinates: <span className="text-[#f0c060]">(162, 162)</span>, <span className="text-[#f0c060]">(2838, 162)</span>, <span className="text-[#f0c060]">(162, 2838)</span>, and <span className="text-[#f0c060]">(2838, 2838)</span>. Lock layer.
              </li>
            </ol>
          </div>

          {/* LAYER 2: MATRIX */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 2 · MATRIX (12-Spoke Saint-Yves Archéomètre Wheel &amp; Sirius Vector)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: Pen Tool (P) · Enable Transform Origin · Power Duplicate (Cmd/Ctrl + J)
              </span>
            </div>
            <ol className="list-decimal list-inside text-xs text-[#e8d5a8] space-y-1.5 font-mono-tabular">
              <li>
                Create Vector Layer <span className="text-[#f0c060]">02_MATRIX</span>. With <strong>Ellipse Tool (M)</strong> draw outer Archéomètre ring: <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px, W: 2676 px, H: 2676 px</span> (Radius = 1338 px), Stroke: <span className="text-[#f0c060]">{primaryStrokeHex}</span>, Width: <span className="text-[#f0c060]">{(4.5 * strokeScale).toFixed(1)} px</span>.
              </li>
              <li>
                Draw vertical spoke #1 (0° Aries) with <strong>Pen Tool (P)</strong> from <span className="text-[#f0c060]">(1500, 1020)</span> up to <span className="text-[#f0c060]">(1500, 162)</span> (Stroke: <span className="text-[#f0c060]">3.0 px</span>).
              </li>
              <li>
                With Move Tool (V), click <strong>Enable Transform Origin</strong> on Context Toolbar and drag the origin crosshair to <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px</span>.
              </li>
              <li>
                Press <span className="text-[#f0c060]">Cmd/Ctrl + J</span> to duplicate, enter <span className="text-[#f0c060]">R: +30°</span> in the Transform Panel, and press <span className="text-[#f0c060]">Cmd/Ctrl + J</span> 10 more times to generate all 12 zodiacal spokes. Color each spoke and its midpoint glyph (<span className="text-[#f0c060]">Radius = 1290 px</span>, Font size <span className="text-[#f0c060]">33 px</span>) using the 12 Archéomètre hex swatches.
              </li>
              <li>
                <strong>Natal Sirius Gate Vector (Cancer 14°20&apos;):</strong> Draw a line from <span className="text-[#f0c060]">(1500, 1500)</span> to length <span className="text-[#f0c060]">1338 px</span>, set Transform Origin to <span className="text-[#f0c060]">(1500, 1500)</span>, and set Rotation <span className="text-[#f0c060]">R: 104.33°</span> (14.33° clockwise from East horizontal). Set Stroke Width to <span className="text-[#f0c060]">5.4 px</span>, Style to <strong>Dashed [12, 12]</strong> in <span className="text-[#FFCC00]">#FFCC00</span>.
              </li>
            </ol>
          </div>

          {/* LAYER 3: CIRCLE */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 3 · CIRCLE (Four Concentric Containment Rings)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: Ellipse Tool (M) · Stroke Panel (F10)
              </span>
            </div>
            <div className="text-xs text-[#e8d5a8] font-mono-tabular space-y-1.5">
              <p className="text-[#8b7355] font-sans">
                Create Layer <span className="text-[#f0c060] font-mono-tabular">03_CIRCLE</span>. Draw 4 concentric circles centered at <span className="text-[#f0c060] font-mono-tabular">X: 1500 px, Y: 1500 px</span> (Fill: None):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                  1. Outer Containment Ring: <span className="text-[#f0c060]">W: 2472 px, H: 2472 px</span> (R=1236) · Stroke: {primaryStrokeHex} · <span className="text-[#f0c060]">{(9.0 * strokeScale).toFixed(1)} px</span> Solid
                </div>
                <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                  2. Outer Text Track Inner Bound: <span className="text-[#f0c060]">W: 2280 px, H: 2280 px</span> (R=1140) · Stroke: {secondaryStrokeHex} · <span className="text-[#f0c060]">{(4.8 * strokeScale).toFixed(1)} px</span> Solid
                </div>
                <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                  3. Inner Text Track Outer Bound: <span className="text-[#f0c060]">W: 2004 px, H: 2004 px</span> (R=1002) · Stroke: {primaryStrokeHex} · <span className="text-[#f0c060]">{(6.6 * strokeScale).toFixed(1)} px</span> Solid
                </div>
                <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                  4. Seal Circumscription Ring: <span className="text-[#f0c060]">W: 1812 px, H: 1812 px</span> (R=906) · Stroke: {primaryStrokeHex} · <span className="text-[#f0c060]">{(3.6 * strokeScale).toFixed(1)} px</span> Dashed [24, 12]
                </div>
              </div>
            </div>
          </div>

          {/* LAYER 4: SEAL */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 4 · SEAL (Primary {archetype.sealGeometry} &amp; Secondary {archetype.secondaryGeometry} Armature)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: {primarySealSpec.tool} · Point Transform Tool (F)
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono-tabular">
              <div className="p-3 border border-[#2a1e0d] bg-[#0f0b06] space-y-1">
                <div className="text-[#f0c060] font-semibold">
                  Primary Seal: {archetype.sealGeometry} ({archetype.planet} / {archetype.orisha})
                </div>
                <div>Center: <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px</span> · Bounding Diameter: <span className="text-[#f0c060]">1812 px × 1812 px</span> (R=906 px)</div>
                <div>Rotation: <span className="text-[#f0c060]">{primarySealSpec.rotation}</span></div>
                <div>Stroke: <span className="text-[#f0c060]">{primaryStrokeHex} · {(9.6 * strokeScale).toFixed(1)} px Solid (Miter Join: 4)</span></div>
                <div className="text-[#8b7355] pt-1 font-sans">{primarySealSpec.notes}</div>
              </div>

              <div className="p-3 border border-[#2a1e0d] bg-[#0f0b06] space-y-1">
                <div className="text-[#f0c060] font-semibold">
                  Secondary Nested Seal: {archetype.secondaryGeometry}
                </div>
                <div>Center: <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px</span> · Bounding Diameter: <span className="text-[#f0c060]">1410 px × 1410 px</span> (R=705 px)</div>
                <div>Rotation: <span className="text-[#f0c060]">{secondarySealSpec.rotation}</span></div>
                <div>Stroke: <span className="text-[#f0c060]">{secondaryStrokeHex} · {(5.7 * strokeScale).toFixed(1)} px Dashed [18, 12]</span></div>
                <div className="text-[#8b7355] pt-1 font-sans">{secondarySealSpec.notes}</div>
              </div>
            </div>
          </div>

          {/* LAYER 5: SQUARE */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 5 · SQUARE (Affinity Designer 2 &ldquo;Quick Grid&rdquo; {gridDim}×{gridDim} Matrix — 708 × 708 px)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: Rectangle Tool (M) + Arrow Keys while dragging (Quick Grid)
              </span>
            </div>
            <ol className="list-decimal list-inside text-xs text-[#e8d5a8] space-y-1.5 font-mono-tabular">
              <li>
                Create Layer <span className="text-[#f0c060]">05_SQUARE</span>. Draw the outer square plate centered at <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px, W: 708 px, H: 708 px</span> (Top-Left corner at <span className="text-[#f0c060]">X: 1146 px, Y: 1146 px</span>, Bottom-Right at <span className="text-[#f0c060]">1854, 1854</span>). Fill: <span className="text-[#f0c060]">#070604 (92% Opacity)</span>, Stroke: <span className="text-[#f0c060]">{primaryStrokeHex} ({(7.2 * strokeScale).toFixed(1)} px)</span>.
              </li>
              <li>
                <strong>Affinity Designer 2 Quick Grid Trick:</strong> Select <strong>Rectangle Tool (M)</strong>, click at <span className="text-[#f0c060]">(1146, 1146)</span> and drag to <span className="text-[#f0c060]">(1854, 1854)</span>. <strong>Before releasing the mouse button</strong>, tap the <strong>Right Arrow (→)</strong> and <strong>Down Arrow (↓)</strong> keys until you have a <span className="text-[#f0c060]">{gridDim} × {gridDim}</span> grid of equal <span className="text-[#f0c060]">{cellPx} px × {cellPx} px</span> cells with 0 px spacing (Cell Stroke: <span className="text-[#f0c060]">2.25 px</span>).
              </li>
              <li>
                Populate each cell using the <strong>Artistic Text Tool (T)</strong> (Font Size: <span className="text-[#f0c060]">{gridDim > 7 ? "45 px" : "54 px"}</span>) aligned to cell centers with{" "}
                <span className="text-[#f0c060]">
                  {useHebrewKamea
                    ? `the ${planetInfo.kameaSize}×${planetInfo.kameaSize} Kamea of ${planetInfo.hebrewName} (MC=${planetInfo.kameaMC})`
                    : `the Abramelin Word Square "${archetype.abramelinName}" (${archetype.abramelinCode})`}
                </span>{" "}
                set in <span className="text-[#f0c060]">{useMagiScript ? "IM Fell English (Alphabet of the Magi)" : "Cinzel / Cormorant Garamond"}</span>.
              </li>
              <li>
                Inscribe the center zero-point seed <span className="text-[#f0c060]">Aleph (א / 𝔞)</span> at exact center <span className="text-[#f0c060]">X: 1500 px, Y: 1500 px</span>.
              </li>
            </ol>
          </div>

          {/* LAYER 6: TEXT */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 6 · TEXT (Curved Path Inscriptions — Layer → Convert to Text Path)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: Ellipse Tool (M) + Artistic Text Tool (T)
              </span>
            </div>
            <p className="text-xs text-[#8b7355]">
              In Affinity Designer 2, draw an Ellipse at <span className="text-[#e8d5a8] font-mono-tabular">(1500, 1500)</span>, select the <strong>Artistic Text Tool (T)</strong>, click on the ellipse edge to convert it to a Curve Text Path, and paste the exact liturgical strings below:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 border border-[#2a1e0d] bg-[#0f0b06] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular font-semibold text-[#f0c060]">
                    Outer Path: W: 2388 px, H: 2388 px (R=1194 px)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("outerText", outerRingString)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-[#d4a843]/50 text-[#f0c060] hover:bg-[#d4a843]/15 cursor-pointer"
                  >
                    {copiedStep === "outerText" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedStep === "outerText" ? "Copied" : "Copy String"}</span>
                  </button>
                </div>
                <div className="font-mono-tabular text-[11px] text-[#8b7355]">
                  Font: {useMagiScript ? "IM Fell English" : "Cinzel"} · 40.5 px · Tracking: +240‰ · Fill: #E8D5A8
                </div>
                <div className="p-2 bg-[#070604] border border-[#2a1e0d] font-mono-tabular text-[11px] text-[#e8d5a8] break-all">
                  {outerRingString}
                </div>
              </div>

              <div className="p-3 border border-[#2a1e0d] bg-[#0f0b06] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular font-semibold text-[#f0c060]">
                    Inner Path: W: 1908 px, H: 1908 px (R=954 px)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("innerText", innerRingString)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-[#d4a843]/50 text-[#f0c060] hover:bg-[#d4a843]/15 cursor-pointer"
                  >
                    {copiedStep === "innerText" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedStep === "innerText" ? "Copied" : "Copy String"}</span>
                  </button>
                </div>
                <div className="font-mono-tabular text-[11px] text-[#8b7355]">
                  Font: JetBrains Mono · 34.5 px · Tracking: +190‰ · Fill: {secondaryStrokeHex}
                </div>
                <div className="p-2 bg-[#070604] border border-[#2a1e0d] font-mono-tabular text-[11px] text-[#e8d5a8] break-all">
                  {innerRingString}
                </div>
              </div>
            </div>
          </div>

          {/* LAYER 7: ACTIVATE */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#f0c060]">
                Layer 7 · ACTIVATE (Four Cardinal Natal Activators &amp; Odu Binary Encoding)
              </div>
              <span className="font-mono-tabular text-xs text-[#d4a843]">
                Tools: Rectangle Tool (M) · Pen Tool (P) · Round Cap Stroke
              </span>
            </div>
            <div className="text-xs font-mono-tabular text-[#e8d5a8] space-y-2">
              <div>
                1. <strong>Four Fixed Natal Cardinal Plates (720 × 84 px rectangles, 3.6 px Stroke, 30 px Font):</strong>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mt-1.5">
                  <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                    <span className="text-[#FF6666]">NORTH (1500, 186) · R: 0°</span>
                    <div className="text-[11px] text-[#8b7355]">N.Node Aries 8°48&apos; (ה / 𝔥)</div>
                  </div>
                  <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                    <span className="text-[#00FFAA]">SOUTH (1500, 2814) · R: 0°</span>
                    <div className="text-[11px] text-[#8b7355]">Sirius Gate 14°20&apos; (ח / 𝔠)</div>
                  </div>
                  <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                    <span className="text-[#FFAA44]">EAST (2814, 1500) · R: 90°</span>
                    <div className="text-[11px] text-[#8b7355]">Sun/Capella 20°38&apos; (ז / 𝔷)</div>
                  </div>
                  <div className="p-2 border border-[#2a1e0d] bg-[#0f0b06]">
                    <span className="text-[#44DDFF]">WEST (186, 1500) · R: -90°</span>
                    <div className="text-[11px] text-[#8b7355]">Moon/Uranus 24°07&apos; (ס / 𝔰)</div>
                  </div>
                </div>
              </div>
              <div>
                2. <strong>Odu {archetype.oduPrimary} Binary Mark Encoding:</strong> Use the <strong>Pen Tool (P)</strong> (Stroke: <span className="text-[#f0c060]">7.2 px, Round Cap</span>) to inscribe the 4-row vertical I/II binary legs flanking the central square at <span className="text-[#f0c060]">Right Leg X: 1938 px, Y: 1440 px</span> (<span className="text-[#f0c060]">[{archetype.oduPattern.map((n) => (n === 1 ? "I" : "II")).join(" · ")}]</span>) and <span className="text-[#f0c060]">Left Leg X: 1062 px, Y: 1440 px</span> (<span className="text-[#f0c060]">[{archetype.oduSecondaryPattern.map((n) => (n === 1 ? "I" : "II")).join(" · ")}]</span>).
              </div>
            </div>
          </div>

          {/* EXPORT PERSONA & FINAL SVG OUTPUT */}
          <div className="bg-[#16100a] border border-[#d4a843]/60 p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              <div className="font-display text-sm font-bold text-[#f0c060] flex items-center gap-2">
                <FileCode className="w-4 h-4 text-[#d4a843]" />
                <span>Affinity Designer 2 Export Settings (File → Export → SVG · Cmd/Ctrl + Opt/Alt + Shift + S)</span>
              </div>
              <div className="font-mono-tabular text-[#e8d5a8]">
                Dimensions: <span className="text-[#f0c060]">3000 × 3000 px (300 DPI)</span> · Preset: <span className="text-[#f0c060]">SVG (digital - high quality)</span> · Rasterize: <span className="text-[#f0c060]">Nothing (Pure Vector)</span> · Export Text as Curves: <span className="text-[#f0c060]">Checked</span> · Flatten Transforms: <span className="text-[#f0c060]">Unchecked (Preserves 7 Layer Groups)</span>
              </div>
            </div>
            <div className="font-mono-tabular text-xs bg-[#070604] border border-[#2a1e0d] px-3 py-2 text-[#f0c060] shrink-0">
              {exportFilename}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
