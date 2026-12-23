import React from 'react';
import { Database, Download, FileJson, Lock, ShieldCheck } from 'lucide-react';
import type { BuyerPrompt, MentionLog } from '../../types/aeo';
import { COMPETITORS, PRIMARY_BRAND } from '../../data/mockBenchmark';
import { exportRowsToCsv, triggerFileDownload } from '../../lib/format';
import { SectionHeader, TelemetryButton } from '../ui/TelemetryPrimitives';

interface SettingsExportsViewProps {
  filteredPrompts: BuyerPrompt[];
  latestByPrompt: Map<string, MentionLog[]>;
  totalRunCount: number;
  onExportToast: (label: string) => void;
}

export function SettingsExportsView({
  filteredPrompts,
  latestByPrompt,
  totalRunCount,
  onExportToast,
}: SettingsExportsViewProps): React.ReactElement {
  const handleCsvExport = () => {
    const csv = exportRowsToCsv(filteredPrompts, latestByPrompt);
    triggerFileDownload('aeo-benchmark-export.csv', csv, 'text/csv;charset=utf-8;');
    onExportToast('Exported filtered cohort as CSV');
  };

  const handleJsonExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      brand: PRIMARY_BRAND,
      competitors: COMPETITORS,
      provenance: 'synthetic',
      promptCount: filteredPrompts.length,
      items: filteredPrompts.map((prompt) => ({
        ...prompt,
        logs: latestByPrompt.get(prompt.id) ?? [],
      })),
    };
    triggerFileDownload(
      'aeo-benchmark-export.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    onExportToast('Exported filtered cohort as JSON');
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
          Data Provenance · Exports · Tier Roadmap
        </p>
        <h1 className="text-h1 text-text-primary mt-0.5">
          Exports &amp; Settings
        </h1>
      </div>

      {/* Exports Card */}
      <section className="telemetry-card p-4 space-y-3">
        <SectionHeader
          title="Cohort Export"
          subtitle="Download the currently filtered prompts, sentiment roles, cited domains, and deltas"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="font-mono text-[12px] text-text-secondary tabular-nums">
            Ready to export <strong className="text-text-primary">{filteredPrompts.length}</strong> prompts ({totalRunCount} total logs in memory)
          </div>
          <div className="flex items-center gap-2">
            <TelemetryButton size="action" onClick={handleCsvExport}>
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </TelemetryButton>
            <TelemetryButton variant="primary" size="action" onClick={handleJsonExport}>
              <FileJson className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </TelemetryButton>
          </div>
        </div>
      </section>

      {/* Active Workspace & Provenance */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="telemetry-card p-4 space-y-3">
          <SectionHeader
            title="Tracked Brand & Rivals"
            subtitle="Configured deterministically for Tier 1 MVP"
          />
          <div className="space-y-2 text-[12px]">
            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="font-mono text-text-muted uppercase text-[11px]">Primary Brand</span>
              <span className="font-semibold text-accent-primary">{PRIMARY_BRAND}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-hairline">
              <span className="font-mono text-text-muted uppercase text-[11px]">Competitors</span>
              <span className="font-mono text-text-primary">{COMPETITORS.join(', ')}</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="font-mono text-text-muted uppercase text-[11px]">Data Mode</span>
              <span className="font-mono text-signal-info uppercase">Synthetic Local State</span>
            </div>
          </div>
        </div>

        <div className="telemetry-card p-4 space-y-3">
          <SectionHeader
            title="Architecture Roadmap"
            subtitle="Unlock live APIs and persistence after Tier 1 verification"
          />
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded-[2px] bg-[#07261D]/60 border border-signal-positive/30">
              <span className="inline-flex items-center gap-2 text-[12px] text-text-primary">
                <ShieldCheck className="h-3.5 w-3.5 text-signal-positive" />
                Tier 1: Zero-Config Prototype
              </span>
              <span className="font-mono text-[10px] uppercase text-signal-positive">Active</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-[2px] bg-canvas border border-hairline">
              <span className="inline-flex items-center gap-2 text-[12px] text-text-secondary">
                <Lock className="h-3.5 w-3.5 text-text-muted" />
                Tier 2: Server LLM &amp; Schema API
              </span>
              <span className="font-mono text-[10px] uppercase text-text-muted">Planned</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-[2px] bg-canvas border border-hairline">
              <span className="inline-flex items-center gap-2 text-[12px] text-text-secondary">
                <Database className="h-3.5 w-3.5 text-text-muted" />
                Tier 3: Supabase RLS, RBAC &amp; Recharts
              </span>
              <span className="font-mono text-[10px] uppercase text-text-muted">Planned</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

