import React, { useState } from "react";
import {
  LIVING_CROSSROADS_KPIS,
  AIRTABLE_22_TABLES,
  SPIRIT_RECONCILIATION_CASES,
  CompiledAirtableRuntimePayload,
} from "../data/airtableRelationalSchema";
import { Database, GitMerge, Download, CheckCircle2, Table, Sparkles } from "lucide-react";

interface AirtableDatabaseExplorerProps {
  runtimePayload: CompiledAirtableRuntimePayload;
}

export const AirtableDatabaseExplorer: React.FC<AirtableDatabaseExplorerProps> = ({
  runtimePayload,
}) => {
  const [activeTab, setActiveTab] = useState<
    "RUNTIME_TABLES" | "INVENTORY_22" | "RELATIONAL_GRAPH" | "SPIRIT_RECONCILIATION"
  >("RUNTIME_TABLES");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");

  const categories = ["ALL", ...Array.from(new Set(AIRTABLE_22_TABLES.map((t) => t.category)))];
  const filteredTables =
    categoryFilter === "ALL"
      ? AIRTABLE_22_TABLES
      : AIRTABLE_22_TABLES.filter((t) => t.category === categoryFilter);

  const handleDownloadRuntimeJson = () => {
    const payload = {
      database: "Living Crossroads | Correspondences Database Runtime Sync",
      kpis: LIVING_CROSSROADS_KPIS,
      generatedAt: new Date().toISOString(),
      tables: {
        Elections: [runtimePayload.electionRecord],
        Talismans: [runtimePayload.talismanRecord],
        RitualSteps: runtimePayload.ritualStepRecords,
        Correspondences_RuntimeLinks: runtimePayload.activeCorrespondenceTriples,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${runtimePayload.talismanRecord.talisman_key}_AIRTABLE_SYNC.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadTalismanCsv = () => {
    const t = runtimePayload.talismanRecord;
    const headers = [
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
    ];
    const escapeCsv = (val: string) => `"${String(val).replace(/"/g, '""')}"`;
    const row = [
      t.talisman_key,
      t.election_key,
      t.archetype_key,
      t.title,
      t.intent_text,
      t.seed,
      t.design_json,
      t.svg_url,
      t.created_at,
      t.status,
    ]
      .map(escapeCsv)
      .join(",");

    const csvContent = `${headers.join(",")}\n${row}\n`;
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${t.talisman_key}_Talismans_Airtable.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-[#0f0b06] border border-[#2a1e0d] p-6 space-y-6">
      {/* Header & KPI Summary Bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2a1e0d] pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#d4a843] flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5" />
            <span>Living Crossroads · 22-Table Airtable Relational Architecture &amp; Live Runtime Sync</span>
          </span>
          <h2 className="font-display text-2xl font-bold text-[#f0c060] mt-1">
            Correspondences Database Backup &amp; Runtime Record Generator
          </h2>
          <p className="text-xs text-[#8b7355] mt-0.5">
            Synchronized with the 22-table, 1,371-record Living Crossroads relational architecture—automatically populating the runtime{" "}
            <span className="text-[#e8d5a8] font-mono-tabular">Elections</span>,{" "}
            <span className="text-[#e8d5a8] font-mono-tabular">Talismans</span>, and{" "}
            <span className="text-[#e8d5a8] font-mono-tabular">RitualSteps</span> tables for your active working.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadTalismanCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border border-[#d4a843] text-[#f0c060] hover:bg-[#d4a843]/15 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Airtable CSV</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadRuntimeJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#d4a843] text-[#070604] hover:bg-[#f0c060] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Full Runtime Sync (JSON)</span>
          </button>
        </div>
      </div>

      {/* 7 KPI Metrics from the Backup Snapshot */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: "Total Tables", value: LIVING_CROSSROADS_KPIS.totalTables, sub: "Airtable Base" },
          { label: "Total Records", value: LIVING_CROSSROADS_KPIS.totalRecords.toLocaleString(), sub: "+6 Live Runtime" },
          { label: "Active Election Rules", value: `${LIVING_CROSSROADS_KPIS.activeElectionRules} / 47`, sub: "Transit Engine" },
          { label: "Relational Links", value: LIVING_CROSSROADS_KPIS.relationalGraphLinks, sub: "Correspondences" },
          { label: "Master Spirits", value: "260", sub: "253 + 9 Reconciled" },
          { label: "Core Ref Tabs", value: LIVING_CROSSROADS_KPIS.coreReferenceTabs, sub: "15 Primary Sources" },
          { label: "System Status", value: "AUDITED", sub: LIVING_CROSSROADS_KPIS.systemStatus, highlight: true },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-[#070604] border border-[#2a1e0d] p-3 space-y-1">
            <div className="text-[10px] uppercase tracking-wider text-[#8b7355]">{kpi.label}</div>
            <div
              className={`font-mono-tabular text-lg font-bold ${
                kpi.highlight ? "text-[#66cc33]" : "text-[#f0c060]"
              }`}
            >
              {kpi.value}
            </div>
            <div className="text-[11px] text-[#6b5533] font-mono-tabular">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#2a1e0d] pb-3">
        {[
          {
            id: "RUNTIME_TABLES",
            label: "01. Live Runtime Records (Elections · Talismans · RitualSteps)",
            icon: Sparkles,
          },
          {
            id: "INVENTORY_22",
            label: "02. Complete 22-Table Schema Inventory (1,371 Records)",
            icon: Table,
          },
          {
            id: "RELATIONAL_GRAPH",
            label: "03. Active Relational Graph Triples (Correspondences)",
            icon: GitMerge,
          },
          {
            id: "SPIRIT_RECONCILIATION",
            label: "04. Spirit Identity Reconciliation (9 Audited Cases)",
            icon: CheckCircle2,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold cursor-pointer border transition-colors ${
                active
                  ? "border-[#d4a843] bg-[#16100a] text-[#f0c060]"
                  : "border-[#2a1e0d] bg-[#070604] text-[#8b7355] hover:text-[#e8d5a8]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: LIVE RUNTIME RECORDS FOR ELECTIONS, TALISMANS, RITUALSTEPS */}
      {activeTab === "RUNTIME_TABLES" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Table 14: Elections Runtime Record */}
            <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#2a1e0d] pb-2">
                <span className="font-display text-sm font-bold text-[#f0c060]">
                  Table 14 · Elections (Live Computed Record)
                </span>
                <span className="text-[11px] font-mono-tabular text-[#66cc33]">
                  key: {runtimePayload.electionRecord.election_key}
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-mono-tabular">
                <div>
                  <span className="text-[#8b7355]">profile_key:</span>{" "}
                  <span className="text-[#e8d5a8]">{runtimePayload.electionRecord.profile_key}</span>
                </div>
                <div>
                  <span className="text-[#8b7355]">archetype_key:</span>{" "}
                  <span className="text-[#f0c060]">{runtimePayload.electionRecord.archetype_key}</span>
                </div>
                <div>
                  <span className="text-[#8b7355]">datetime_utc:</span>{" "}
                  <span className="text-[#e8d5a8]">{runtimePayload.electionRecord.datetime_utc}</span>
                </div>
                <div>
                  <span className="text-[#8b7355]">score:</span>{" "}
                  <span className="text-[#66cc33] font-bold">
                    {runtimePayload.electionRecord.score >= 0 ? "+" : ""}
                    {runtimePayload.electionRecord.score}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#8b7355]">rule_version:</span>{" "}
                  <span className="text-[#a8b4c0]">{runtimePayload.electionRecord.rule_version}</span>
                </div>
                <div className="col-span-2 pt-1">
                  <span className="text-[#8b7355] block mb-1">calculation_json:</span>
                  <pre className="p-2 bg-[#0f0b06] border border-[#2a1e0d] text-[11px] text-[#e8d5a8] overflow-x-auto">
                    {runtimePayload.electionRecord.calculation_json}
                  </pre>
                </div>
              </dl>
            </div>

            {/* Table 15: Talismans Runtime Record */}
            <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#2a1e0d] pb-2">
                <span className="font-display text-sm font-bold text-[#f0c060]">
                  Table 15 · Talismans (Live Constructed Record)
                </span>
                <span className="text-[11px] font-mono-tabular text-[#66cc33]">
                  key: {runtimePayload.talismanRecord.talisman_key}
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-mono-tabular">
                <div className="col-span-2">
                  <span className="text-[#8b7355]">title:</span>{" "}
                  <span className="text-[#f0c060] font-semibold">{runtimePayload.talismanRecord.title}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#8b7355]">seed:</span>{" "}
                  <span className="text-[#d4a843]">{runtimePayload.talismanRecord.seed}</span>
                </div>
                <div>
                  <span className="text-[#8b7355]">svg_url:</span>{" "}
                  <span className="text-[#a8b4c0]">{runtimePayload.talismanRecord.svg_url}</span>
                </div>
                <div>
                  <span className="text-[#8b7355]">status:</span>{" "}
                  <span className="text-[#66cc33]">{runtimePayload.talismanRecord.status}</span>
                </div>
                <div className="col-span-2 pt-1">
                  <span className="text-[#8b7355] block mb-1">design_json:</span>
                  <pre className="p-2 bg-[#0f0b06] border border-[#2a1e0d] text-[11px] text-[#e8d5a8] overflow-x-auto">
                    {runtimePayload.talismanRecord.design_json}
                  </pre>
                </div>
              </dl>
            </div>
          </div>

          {/* Table 16: RitualSteps Runtime Records */}
          <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#2a1e0d] pb-2">
              <span className="font-display text-sm font-bold text-[#f0c060]">
                Table 16 · RitualSteps (4 Consecration Sequence Records Linked to {runtimePayload.talismanRecord.talisman_key})
              </span>
              <span className="text-xs font-mono-tabular text-[#8b7355]">
                Foreign Key: talisman_key
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#2a1e0d] text-[#8b7355] font-mono-tabular">
                    <th className="py-2 pr-3">step_key</th>
                    <th className="py-2 px-2">seq</th>
                    <th className="py-2 px-3">title</th>
                    <th className="py-2 pl-3">verification_notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a1e0d]/60">
                  {runtimePayload.ritualStepRecords.map((st) => (
                    <tr key={st.step_key} className="hover:bg-[#16100a]/50">
                      <td className="py-2 pr-3 font-mono-tabular text-[#d4a843] whitespace-nowrap">
                        {st.step_key}
                      </td>
                      <td className="py-2 px-2 font-mono-tabular text-[#f0c060]">0{st.sequence}</td>
                      <td className="py-2 px-3 font-semibold text-[#e8d5a8]">{st.title}</td>
                      <td className="py-2 pl-3 text-[#8b7355]">{st.verification_notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMPLETE 22-TABLE INVENTORY */}
      {activeTab === "INVENTORY_22" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#8b7355]">
              Filter by Relational Category:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                    categoryFilter === cat
                      ? "border-[#d4a843] bg-[#d4a843] text-[#070604] font-semibold"
                      : "border-[#2a1e0d] bg-[#070604] text-[#8b7355] hover:text-[#e8d5a8]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto bg-[#070604] border border-[#2a1e0d]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#2a1e0d] text-[#8b7355] bg-[#0f0b06]">
                  <th className="py-2.5 px-3">Table Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-2 text-right">Records</th>
                  <th className="py-2.5 px-3">Primary Field</th>
                  <th className="py-2.5 px-3">Schema Fields</th>
                  <th className="py-2.5 px-3">Backup / Runtime Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a1e0d]/60">
                {filteredTables.map((tb) => (
                  <tr
                    key={tb.tableName}
                    className={tb.isRuntimeTable ? "bg-[#16100a]/70" : "hover:bg-[#16100a]/40"}
                  >
                    <td className="py-2.5 px-3 font-semibold text-[#f0c060] whitespace-nowrap">
                      {tb.tableName}
                    </td>
                    <td className="py-2.5 px-3 text-[#a8b4c0] whitespace-nowrap">{tb.category}</td>
                    <td className="py-2.5 px-2 text-right font-mono-tabular font-bold text-[#d4a843]">
                      {tb.isRuntimeTable
                        ? tb.tableName === "RitualSteps"
                          ? "4 (Live)"
                          : "1 (Live)"
                        : tb.recordCount}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-[#e8d5a8] whitespace-nowrap">
                      {tb.primaryField}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-[11px] text-[#8b7355]">
                      {tb.schemaFields.join(", ")}
                    </td>
                    <td className="py-2.5 px-3 font-mono-tabular text-[11px] whitespace-nowrap">
                      <span className={tb.isRuntimeTable ? "text-[#66cc33]" : "text-[#e8d5a8]"}>
                        {tb.backupStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: RELATIONAL GRAPH TRIPLES (CORRESPONDENCES TABLE) */}
      {activeTab === "RELATIONAL_GRAPH" && (
        <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-3">
          <div className="text-xs text-[#8b7355]">
            Active Relational Graph Triples (<span className="text-[#f0c060] font-mono-tabular">subject_key → predicate → object_key</span>) resolved from the 369-link{" "}
            <strong className="text-[#e8d5a8]">Correspondences</strong> table for your current talisman:
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono-tabular">
              <thead>
                <tr className="border-b border-[#2a1e0d] text-[#8b7355]">
                  <th className="py-2 pr-2">correspondence_key</th>
                  <th className="py-2 px-2">subject_type : subject_key</th>
                  <th className="py-2 px-2">predicate</th>
                  <th className="py-2 px-2">object_type : object_key</th>
                  <th className="py-2 px-2">literal_value</th>
                  <th className="py-2 pl-2">confidence / status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a1e0d]/60">
                {runtimePayload.activeCorrespondenceTriples.map((tr) => (
                  <tr key={tr.correspondence_key}>
                    <td className="py-2 pr-2 text-[#d4a843]">{tr.correspondence_key}</td>
                    <td className="py-2 px-2 text-[#e8d5a8]">
                      {tr.subject_type} · <span className="text-[#f0c060]">{tr.subject_key}</span>
                    </td>
                    <td className="py-2 px-2 text-[#00CCFF]">{tr.predicate}</td>
                    <td className="py-2 px-2 text-[#e8d5a8]">
                      {tr.object_type} · <span className="text-[#f0c060]">{tr.object_key}</span>
                    </td>
                    <td className="py-2 px-2 font-sans text-[#e8d5a8]">{tr.literal_value}</td>
                    <td className="py-2 pl-2 text-[#66cc33]">
                      {tr.confidence} · {tr.review_status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: SPIRIT IDENTITY RECONCILIATION (9 AUDITED CASES) */}
      {activeTab === "SPIRIT_RECONCILIATION" && (
        <div className="bg-[#070604] border border-[#2a1e0d] p-4 space-y-3">
          <div className="text-xs text-[#8b7355]">
            All 9 Canonical Entity Resolution cases from the{" "}
            <strong className="text-[#e8d5a8]">Spirit Identity Reconciliation</strong> table (reconciling the 253{" "}
            <em>Spirits</em> and 260 <em>Master Spirits</em> records across <em>Stellas Daemonum</em>, <em>Oberon</em>,{" "}
            <em>Goetia</em>, and <em>OEMS</em>):
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#2a1e0d] text-[#8b7355] font-mono-tabular">
                  <th className="py-2 pr-2">case_key</th>
                  <th className="py-2 px-2">name_a</th>
                  <th className="py-2 px-2">name_b</th>
                  <th className="py-2 px-2">decision</th>
                  <th className="py-2 pl-2">evidence &amp; philological notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a1e0d]/60">
                {SPIRIT_RECONCILIATION_CASES.map((c) => (
                  <tr key={c.case_key} className="hover:bg-[#16100a]/40">
                    <td className="py-2 pr-2 font-mono-tabular text-[#d4a843] whitespace-nowrap">
                      {c.case_key}
                    </td>
                    <td className="py-2 px-2 font-semibold text-[#f0c060]">{c.name_a}</td>
                    <td className="py-2 px-2 text-[#e8d5a8]">{c.name_b}</td>
                    <td className="py-2 px-2 font-mono-tabular text-[11px]">
                      <span
                        className={
                          c.decision === "MERGED_CANONICAL" ? "text-[#66cc33]" : "text-[#00CCFF]"
                        }
                      >
                        {c.decision}
                      </span>
                    </td>
                    <td className="py-2 pl-2 text-[#8b7355]">{c.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
