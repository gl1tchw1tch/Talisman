import React, { useEffect, useRef, useState } from "react";
import {
  IntentArchetype,
  EvaluatedElectionDay,
  PLANET_CORRESPONDENCES,
} from "../data/grimoireData";
import {
  AestheticMode,
  AESTHETIC_SOLUTIONS,
  LayerVisibility,
  TalismanVectorCanvas,
} from "./TalismanVectorCanvas";
import {
  ExplainedOfficerRank,
  SpiritRetinueMember,
  BehenianStarEntry,
} from "../data/soiSynthesisEngine";
import { Download, Sparkles, Layers, Eye, RefreshCw } from "lucide-react";

interface TalismanCompleteImagePlateProps {
  archetype: IntentArchetype;
  election: EvaluatedElectionDay;
  aesthetic: AestheticMode;
  onSelectAesthetic: (mode: AestheticMode) => void;
  visibleLayers: LayerVisibility;
  useMagiScript: boolean;
  useHebrewKamea: boolean;
  soiGematriaV: number;
  soiOfficers: ExplainedOfficerRank[];
  spiritRetinue: {
    logicalPrimary: SpiritRetinueMember;
    siriusGateAnchor: SpiritRetinueMember;
    abstractTranspersonal: SpiritRetinueMember;
    triNodalWeaver: SpiritRetinueMember;
  };
  behenianStars: BehenianStarEntry[];
  exportFilename: string;
}

type MaterialPreset = "AUTO_PERSPECTIVE" | "OBSIDIAN_GOLD" | "LAPIS_BRASS" | "SILVER_MOONSTONE" | "BRONZE_CARNELIAN";

export const TalismanCompleteImagePlate: React.FC<TalismanCompleteImagePlateProps> = ({
  archetype,
  election,
  aesthetic,
  onSelectAesthetic,
  visibleLayers,
  useMagiScript,
  useHebrewKamea,
  soiGematriaV,
  soiOfficers,
  spiritRetinue,
  behenianStars,
  exportFilename,
}) => {
  const hiddenSvgRef = useRef<SVGSVGElement | null>(null);
  const [renderedDataUrl, setRenderedDataUrl] = useState<string>("");
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [materialPreset, setMaterialPreset] = useState<MaterialPreset>("AUTO_PERSPECTIVE");
  const [includeGemCabochons, setIncludeGemCabochons] = useState<boolean>(true);
  const [engraveReliefDepth, setEngraveReliefDepth] = useState<"DEEP_INTAGLIO" | "RAISED_GILT" | "MUSEUM_PLATE">("RAISED_GILT");

  const planetInfo = PLANET_CORRESPONDENCES[archetype.planet] || PLANET_CORRESPONDENCES.Mercury;
  const solutionMeta = AESTHETIC_SOLUTIONS[aesthetic];

  const activeMaterial: Exclude<MaterialPreset, "AUTO_PERSPECTIVE"> =
    materialPreset !== "AUTO_PERSPECTIVE"
      ? materialPreset
      : aesthetic === "OCCULT MINIMALISM"
      ? "OBSIDIAN_GOLD"
      : aesthetic === "SURREAL MYSTICISM"
      ? "LAPIS_BRASS"
      : aesthetic === "SOFT ASTRAL"
      ? "SILVER_MOONSTONE"
      : "BRONZE_CARNELIAN";

  // Synthesize the complete consecrated talisman image onto a high-res canvas
  const generateCompleteTalismanImage = async () => {
    if (!hiddenSvgRef.current) return;
    setIsRendering(true);

    try {
      const svgEl = hiddenSvgRef.current;
      const serializer = new XMLSerializer();
      let svgString = serializer.serializeToString(svgEl);
      if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
        svgString = svgString.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      }

      const renderSize = 1800; // High-res crisp rasterization
      const canvas = document.createElement("canvas");
      canvas.width = renderSize;
      canvas.height = renderSize;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const cx = renderSize / 2;
      const cy = renderSize / 2;

      // 1. Draw Altar / Archival Mount Backdrop
      const bgGrad = ctx.createRadialGradient(cx, cy, renderSize * 0.1, cx, cy, renderSize * 0.72);
      if (activeMaterial === "OBSIDIAN_GOLD") {
        bgGrad.addColorStop(0, "#14110d");
        bgGrad.addColorStop(0.65, "#080604");
        bgGrad.addColorStop(1, "#030201");
      } else if (activeMaterial === "LAPIS_BRASS") {
        bgGrad.addColorStop(0, "#101935");
        bgGrad.addColorStop(0.65, "#070b18");
        bgGrad.addColorStop(1, "#03050b");
      } else if (activeMaterial === "SILVER_MOONSTONE") {
        bgGrad.addColorStop(0, "#162038");
        bgGrad.addColorStop(0.65, "#090d18");
        bgGrad.addColorStop(1, "#04060b");
      } else {
        bgGrad.addColorStop(0, "#240909");
        bgGrad.addColorStop(0.65, "#0f0303");
        bgGrad.addColorStop(1, "#050101");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, renderSize, renderSize);

      // 2. Procedural Mineral / Hammered Metal Micro-Grain Texture
      ctx.save();
      for (let i = 0; i < 2400; i++) {
        const gx = Math.random() * renderSize;
        const gy = Math.random() * renderSize;
        const gr = Math.random() * 2.2 + 0.4;
        ctx.fillStyle =
          activeMaterial === "LAPIS_BRASS" && Math.random() > 0.7
            ? "rgba(240, 192, 96, 0.08)" // Pyrite flecks in Lapis Lazuli
            : activeMaterial === "SILVER_MOONSTONE"
            ? "rgba(210, 230, 255, 0.05)"
            : "rgba(212, 168, 67, 0.04)";
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Forged Physical Talisman Disc / Plate Bevel
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 42;
      ctx.shadowOffsetY = 16;

      const rimGrad = ctx.createLinearGradient(0, 0, renderSize, renderSize);
      if (activeMaterial === "SILVER_MOONSTONE") {
        rimGrad.addColorStop(0, "#e6eef8");
        rimGrad.addColorStop(0.5, "#7f8fa6");
        rimGrad.addColorStop(1, "#d4a843");
      } else if (activeMaterial === "BRONZE_CARNELIAN") {
        rimGrad.addColorStop(0, "#f0c060");
        rimGrad.addColorStop(0.5, "#8b261d");
        rimGrad.addColorStop(1, "#5c3a18");
      } else {
        rimGrad.addColorStop(0, "#f5d78e");
        rimGrad.addColorStop(0.5, "#b38328");
        rimGrad.addColorStop(1, "#593e10");
      }

      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 14;
      ctx.strokeRect(28, 28, renderSize - 56, renderSize - 56);
      ctx.restore();

      // 4. Composite the Live 3000×3000 SVG Vector Engraving with Relief Shadows
      const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);

      await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          // Engraved shadow / relief layer
          ctx.save();
          if (engraveReliefDepth === "DEEP_INTAGLIO") {
            ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
            ctx.shadowBlur = 8;
            ctx.shadowOffsetX = 3;
            ctx.shadowOffsetY = 4;
          } else if (engraveReliefDepth === "RAISED_GILT") {
            ctx.shadowColor = "rgba(240, 192, 96, 0.38)";
            ctx.shadowBlur = 16;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 2;
          }
          ctx.drawImage(img, 36, 36, renderSize - 72, renderSize - 72);
          ctx.restore();

          // Second pass crisp metallic highlight pass
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = engraveReliefDepth === "RAISED_GILT" ? 0.24 : 0.12;
          ctx.drawImage(img, 35, 35, renderSize - 72, renderSize - 72);
          ctx.restore();

          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve();
        };
        img.src = url;
      });

      // 5. Optional Physical Behenian Gemstone Cabochons at the Star Nodes & Corners
      if (includeGemCabochons) {
        const drawCabochon = (x: number, y: number, r: number, hexCore: string, hexRim: string, label?: string) => {
          ctx.save();
          ctx.shadowColor = "rgba(0,0,0,0.85)";
          ctx.shadowBlur = 12;
          ctx.shadowOffsetY = 4;

          // Gold bezel setting
          ctx.beginPath();
          ctx.arc(x, y, r + 5, 0, Math.PI * 2);
          ctx.fillStyle = "#d4a843";
          ctx.fill();

          // Gemstone cabochon dome
          const gemGrad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
          gemGrad.addColorStop(0, "#ffffff");
          gemGrad.addColorStop(0.28, hexCore);
          gemGrad.addColorStop(0.85, hexRim);
          gemGrad.addColorStop(1, "#050505");

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = gemGrad;
          ctx.fill();

          if (label) {
            ctx.fillStyle = "#f0c060";
            ctx.font = "600 15px 'JetBrains Mono', monospace";
            ctx.textAlign = "center";
            ctx.fillText(label, x, y + r + 22);
          }
          ctx.restore();
        };

        // 4 Corner Planetary Stone Cabochons
        const cornerStoneColor = planetInfo.primaryHex || "#00FFAA";
        drawCabochon(88, 88, 16, cornerStoneColor, "#0a1f17");
        drawCabochon(renderSize - 88, 88, 16, cornerStoneColor, "#0a1f17");
        drawCabochon(88, renderSize - 88, 16, cornerStoneColor, "#0a1f17");
        drawCabochon(renderSize - 88, renderSize - 88, 16, cornerStoneColor, "#0a1f17");

        // 3 Behenian Fixed Star Cabochons along the outer ring (Sirius Beryl, Capella Sapphire, Vega Chrysolite)
        const starNodes = [
          { deg: 104.33, core: "#00ffcc", rim: "#005544" }, // Sirius - Beryl
          { deg: 81.85, core: "#ffaa22", rim: "#663300" },  // Capella - Sapphire/Gold
          { deg: 285.32, core: "#33ccff", rim: "#003366" }, // Vega - Chrysolite
        ];
        const ringR = renderSize * 0.39;
        starNodes.forEach((st) => {
          const rad = ((st.deg - 90) * Math.PI) / 180;
          const sx = cx + ringR * Math.cos(rad);
          const sy = cy + ringR * Math.sin(rad);
          drawCabochon(sx, sy, 13, st.core, st.rim);
        });
      }

      // 6. Specular Museum Candlelight Sheen & Consecration Colophon Stamp
      const sheenGrad = ctx.createRadialGradient(
        renderSize * 0.28,
        renderSize * 0.22,
        10,
        cx,
        cy,
        renderSize * 0.75
      );
      sheenGrad.addColorStop(0, "rgba(255, 235, 190, 0.11)");
      sheenGrad.addColorStop(0.5, "rgba(255, 235, 190, 0.02)");
      sheenGrad.addColorStop(1, "rgba(0, 0, 0, 0.28)");
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, renderSize, renderSize);

      setRenderedDataUrl(canvas.toDataURL("image/png", 1.0));
    } catch (err) {
      console.error("Failed to render complete talisman plate:", err);
    } finally {
      setIsRendering(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      generateCompleteTalismanImage();
    }, 80);
    return () => clearTimeout(timer);
  }, [
    archetype,
    election,
    aesthetic,
    visibleLayers,
    useMagiScript,
    useHebrewKamea,
    soiGematriaV,
    materialPreset,
    includeGemCabochons,
    engraveReliefDepth,
  ]);

  const handleDownloadPng = () => {
    if (!renderedDataUrl) return;
    const a = document.createElement("a");
    a.href = renderedDataUrl;
    a.download = exportFilename.replace(/\.svg$/i, `_${aesthetic.replace(/\s+/g, "-")}_COMPLETE_PLATE.png`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section className="bg-[#0f0b06] border border-[#d4a843]/70 p-6 space-y-6">
      {/* Hidden offscreen SVG used as exact vector engraving master */}
      <div className="sr-only" aria-hidden="true">
        <TalismanVectorCanvas
          archetype={archetype}
          election={election}
          aesthetic={aesthetic}
          visibleLayers={visibleLayers}
          useMagiScript={useMagiScript}
          useHebrewKamea={useHebrewKamea}
          soiGematriaV={soiGematriaV}
          soiOfficers={soiOfficers}
          spiritRetinue={spiritRetinue}
          behenianStars={behenianStars}
          svgRef={hiddenSvgRef}
        />
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2a1e0d] pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#d4a843] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Final Stage Deliverable · Complete Consecrated Talisman Plate &amp; 4 SOI Perspective Solutions</span>
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#f0c060] mt-1">
            Complete Talisman Image &amp; Four Perspective Solutions
          </h2>
          <p className="text-xs text-[#8b7355] mt-1 max-w-3xl">
            Each aesthetic mode below re-architects your Statement of Intent (<span className="text-[#e8d5a8] font-mono-tabular">V_SOI = {soiGematriaV}</span>) from a distinct astrological and spatial perspective—simplifying and spreading elements across the 3000 × 3000 px field to present <strong>1 of 4 unique solutions</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={generateCompleteTalismanImage}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-[#2a1e0d] bg-[#16100a] text-[#e8d5a8] hover:border-[#d4a843] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRendering ? "animate-spin text-[#f0c060]" : ""}`} />
            <span>Re-Strike Plate</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={!renderedDataUrl}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#d4a843] text-[#070604] hover:bg-[#f0c060] transition-colors cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>Download Complete Talisman Image (PNG)</span>
          </button>
        </div>
      </div>

      {/* 1 OF 4 UNIQUE SOLUTIONS SELECTOR CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(Object.keys(AESTHETIC_SOLUTIONS) as AestheticMode[]).map((modeKey) => {
          const sol = AESTHETIC_SOLUTIONS[modeKey];
          const isSelected = aesthetic === modeKey;
          return (
            <button
              key={modeKey}
              type="button"
              onClick={() => onSelectAesthetic(modeKey)}
              className={`text-left p-4 border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "border-[#d4a843] bg-[#19120a] shadow-lg"
                  : "border-[#2a1e0d] bg-[#070604] hover:border-[#6b5533]"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono-tabular">
                  <span className={isSelected ? "text-[#f0c060] font-bold" : "text-[#d4a843]"}>
                    {sol.solutionNumber}
                  </span>
                  {isSelected && (
                    <span className="text-[#66cc33] uppercase tracking-wider">● Active Solution</span>
                  )}
                </div>
                <div className="font-display text-sm font-bold text-[#f0c060]">
                  {sol.perspectiveTitle}
                </div>
                <div className="text-[11px] font-mono-tabular text-[#a8b4c0]">
                  Mode: {sol.mode}
                </div>
                <p className="text-xs text-[#e8d5a8] leading-relaxed">
                  {sol.howItViewsSoi}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#2a1e0d] text-[11px] text-[#8b7355]">
                <strong className="text-[#d4a843]">Natal Lens:</strong> {sol.natalLens}
              </div>
            </button>
          );
        })}
      </div>

      {/* MAIN COMPLETE TALISMAN IMAGE DISPLAY & PERSPECTIVE BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: High-Resolution Complete Talisman Plate Image */}
        <div className="lg:col-span-7 bg-[#070604] border border-[#2a1e0d] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2a1e0d] pb-3">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#d4a843]">
                {solutionMeta.solutionNumber} · {solutionMeta.perspectiveTitle}
              </div>
              <div className="text-xs text-[#8b7355] font-mono-tabular">
                Physical Material Plate: {solutionMeta.materialFinish} · Stone: {planetInfo.stone} &amp; Beryl
              </div>
            </div>
            <span className="text-xs font-mono-tabular text-[#66cc33]">
              3000 × 3000 Scale · Complete Talisman Render
            </span>
          </div>

          <div className="relative mx-auto max-w-[640px] aspect-square border border-[#2a1e0d] bg-[#040302] flex items-center justify-center overflow-hidden shadow-2xl">
            {renderedDataUrl ? (
              <img
                src={renderedDataUrl}
                alt={`Complete Consecrated Talisman — ${solutionMeta.perspectiveTitle}`}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-xs text-[#8b7355] font-mono-tabular">
                Forging Complete Talisman Plate...
              </div>
            )}
          </div>

          {/* Material & Engraving Finish Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="bg-[#0f0b06] border border-[#2a1e0d] p-3 space-y-1.5">
              <label className="text-[11px] uppercase tracking-wider text-[#8b7355] block">
                Plate Material Finish
              </label>
              <select
                value={materialPreset}
                onChange={(e) => setMaterialPreset(e.target.value as MaterialPreset)}
                className="w-full bg-[#070604] border border-[#2a1e0d] px-2.5 py-1.5 text-xs text-[#f0c060] focus:border-[#d4a843] focus:outline-none"
              >
                <option value="AUTO_PERSPECTIVE">Auto (Match Solution Theme)</option>
                <option value="OBSIDIAN_GOLD">Obsidian &amp; 24k Gold Inlay</option>
                <option value="LAPIS_BRASS">Lapis Lazuli &amp; Astrolabe Brass</option>
                <option value="SILVER_MOONSTONE">Astral Silver &amp; Moonstone</option>
                <option value="BRONZE_CARNELIAN">Ritual Bronze &amp; Carnelian</option>
              </select>
            </div>

            <div className="bg-[#0f0b06] border border-[#2a1e0d] p-3 space-y-1.5">
              <label className="text-[11px] uppercase tracking-wider text-[#8b7355] block">
                Engraving Relief Style
              </label>
              <select
                value={engraveReliefDepth}
                onChange={(e) =>
                  setEngraveReliefDepth(e.target.value as "DEEP_INTAGLIO" | "RAISED_GILT" | "MUSEUM_PLATE")
                }
                className="w-full bg-[#070604] border border-[#2a1e0d] px-2.5 py-1.5 text-xs text-[#f0c060] focus:border-[#d4a843] focus:outline-none"
              >
                <option value="RAISED_GILT">Raised Gilt &amp; Candlelight Glow</option>
                <option value="DEEP_INTAGLIO">Deep Intaglio Carved Relief</option>
                <option value="MUSEUM_PLATE">Flat Archival Copperplate</option>
              </select>
            </div>

            <div className="bg-[#0f0b06] border border-[#2a1e0d] p-3 flex flex-col justify-center">
              <label className="flex items-center gap-2 text-xs text-[#e8d5a8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeGemCabochons}
                  onChange={(e) => setIncludeGemCabochons(e.target.checked)}
                  className="accent-[#d4a843]"
                />
                <span>Mount Behenian Star &amp; Corner Gemstone Cabochons ({planetInfo.stone} / Beryl)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Detailed Explanation of the Active Perspective Solution */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#070604] border border-[#2a1e0d] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#d4a843]">
              <Eye className="w-4 h-4" />
              <span>How {solutionMeta.solutionNumber} Views Your Statement of Intent</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#f0c060]">
              {solutionMeta.perspectiveTitle} ({solutionMeta.mode})
            </h3>
            <p className="text-xs text-[#d4a843] font-mono-tabular">
              {solutionMeta.themeSubtitle}
            </p>
            <p className="text-xs text-[#e8d5a8] leading-relaxed">
              {solutionMeta.howItViewsSoi}
            </p>
            <div className="p-3 bg-[#0f0b06] border border-[#2a1e0d] text-xs text-[#8b7355] leading-relaxed">
              <strong className="text-[#f0c060]">Spatial De-Crowding &amp; Distribution Strategy:</strong>{" "}
              {solutionMeta.spatialStrategy}
            </div>
          </div>

          <div className="bg-[#070604] border border-[#2a1e0d] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#d4a843]">
              <Layers className="w-4 h-4" />
              <span>Spread-Out Elements Unique to {solutionMeta.solutionNumber}</span>
            </div>
            <ul className="space-y-2 text-xs text-[#e8d5a8]">
              {solutionMeta.keyElementsSpread.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#f0c060] font-mono-tabular">0{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#070604] border border-[#2a1e0d] p-5 space-y-2.5 text-xs">
            <div className="text-xs uppercase tracking-wider text-[#d4a843]">
              Embedded Spirit &amp; Stellar Anchors on This Plate
            </div>
            <div className="space-y-1.5 font-mono-tabular text-[#e8d5a8]">
              <div>
                <span className="text-[#8b7355]">SOI Gematria Adjuster:</span>{" "}
                <strong className="text-[#f0c060]">V_SOI = {soiGematriaV}</strong> · High Overseer:{" "}
                <strong className="text-[#d4a843]">{soiOfficers[7]?.number.toLocaleString()}</strong>
              </div>
              <div>
                <span className="text-[#8b7355]">4-Spirit Council:</span>{" "}
                {spiritRetinue.logicalPrimary.name} · {spiritRetinue.siriusGateAnchor.name} ·{" "}
                {spiritRetinue.abstractTranspersonal.name} · {spiritRetinue.triNodalWeaver.name}
              </div>
              <div>
                <span className="text-[#8b7355]">Behenian Star Stones:</span>{" "}
                <span className="text-[#FFCC00]">
                  {behenianStars.map((s) => `${s.name} (${s.stone})`).join(" · ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
