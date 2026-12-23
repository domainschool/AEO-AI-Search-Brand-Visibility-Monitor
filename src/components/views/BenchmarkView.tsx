import React from 'react';
import { Play, RotateCcw } from 'lucide-react';
import type { BuyerPrompt, EngineName, FunnelStage, MentionLog, TriageFilters } from '../../types/aeo';
import { FUNNEL_STAGES, STAGE_LABELS } from '../../types/aeo';
import { formatRelativeDate, formatSignedPp } from '../../lib/format';
import { getPrimaryLogForPrompt } from '../../lib/metrics';
import {
  EngineChip,
  SentimentBadge,
  TelemetryButton,
} from '../ui/TelemetryPrimitives';

interface BenchmarkViewProps {
  prompts: BuyerPrompt[];
  latestByPrompt: Map<string, MentionLog[]>;
  filters: TriageFilters;
  onSelectStage: (stage: FunnelStage | 'all') => void;
  onResetFilters: () => void;
  onOpenEvidence: (promptId: string, engine?: EngineName) => void;
  onSimulateRun: (promptId: string, engine?: EngineName) => void;
}

export function BenchmarkView({
  prompts,
  latestByPrompt,
  filters,
  onSelectStage,
  onResetFilters,
  onOpenEvidence,
  onSimulateRun,
}: BenchmarkViewProps): React.ReactElement {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
            100-Prompt Buyer-Intent Cohort
          </p>
          <h1 className="text-h1 text-text-primary mt-0.5">
            Prompt Benchmark Explorer
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filters.selectedStage}
            onChange={(e) => onSelectStage(e.target.value as FunnelStage | 'all')}
            aria-label="Filter by funnel stage"
            className="telemetry-input h-7 px-2 font-mono text-[11px]"
          >
            <option value="all">Stage: All (5)</option>
            {FUNNEL_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {STAGE_LABELS[stage]}
              </option>
            ))}
          </select>

          <TelemetryButton onClick={onResetFilters}>
            <RotateCcw className="h-3 w-3" />
            <span>Reset Filters</span>
          </TelemetryButton>
        </div>
      </div>

      {/* Prompt Matrix Table */}
      <div className="telemetry-card overflow-hidden">
        <div className="px-3 py-2 border-b border-hairline bg-canvas/50 flex items-center justify-between font-mono text-[11px] text-text-muted">
          <span className="tabular-nums">
            Showing <strong className="text-text-primary">{prompts.length}</strong> prompts · click row for Evidence Drawer
          </span>
          <span className="hidden sm:inline">
            Engines: {filters.selectedEngines.join(', ')}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-elevated/60 border-b border-hairline font-mono text-[11px] uppercase tracking-[0.05em] text-text-secondary sticky top-0">
                <th className="py-2 px-3 font-medium">ID</th>
                <th className="py-2 px-3 font-medium">Prompt</th>
                <th className="py-2 px-3 font-medium">Stage</th>
                <th className="py-2 px-3 font-medium">Engine</th>
                <th className="py-2 px-3 font-medium">Sentiment Role</th>
                <th className="py-2 px-3 font-medium text-right">Delta</th>
                <th className="py-2 px-3 font-medium text-right">Rivals</th>
                <th className="py-2 px-3 font-medium text-right">Last Run</th>
                <th className="py-2 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {prompts.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-10 px-3 text-center text-body text-text-muted"
                  >
                    No prompts match the current triage filters. Reset filters to inspect all 100 prompts.
                  </td>
                </tr>
              ) : (
                prompts.map((prompt) => {
                  const pLogs = latestByPrompt.get(prompt.id) ?? [];
                  const latest = getPrimaryLogForPrompt(pLogs);
                  if (!latest) return null;

                  return (
                    <tr
                      key={prompt.id}
                      onClick={() => onOpenEvidence(prompt.id, latest.engine)}
                      className="min-h-[40px] hover:bg-surface-elevated transition-colors cursor-pointer group"
                    >
                      <td className="py-2 px-3 font-mono text-[11px] text-accent-primary whitespace-nowrap">
                        {prompt.id}
                      </td>
                      <td className="py-2 px-3 max-w-[380px]">
                        <p className="text-[13px] text-text-primary leading-snug truncate">
                          {prompt.text}
                        </p>
                        <p className="font-mono text-[10px] text-text-muted mt-0.5 truncate">
                          {prompt.persona} · P{prompt.priorityWeight}
                        </p>
                      </td>
                      <td className="py-2 px-3 font-mono text-[11px] text-text-secondary whitespace-nowrap">
                        {STAGE_LABELS[prompt.stage]}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap">
                        <EngineChip engine={latest.engine} />
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap">
                        <SentimentBadge role={latest.sentimentRole} />
                      </td>
                      <td
                        className={`py-2 px-3 font-mono text-[11px] tabular-nums text-right whitespace-nowrap ${
                          latest.previousSocDelta >= 0
                            ? 'text-signal-positive'
                            : 'text-signal-critical'
                        }`}
                      >
                        {formatSignedPp(latest.previousSocDelta)}
                      </td>
                      <td className="py-2 px-3 font-mono text-[11px] tabular-nums text-text-secondary text-right whitespace-nowrap">
                        {latest.competitorMentions.length}
                      </td>
                      <td className="py-2 px-3 font-mono text-[11px] tabular-nums text-text-muted text-right whitespace-nowrap">
                        {formatRelativeDate(latest.runDate)}
                      </td>
                      <td
                        className="py-2 px-3 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => onSimulateRun(prompt.id, latest.engine)}
                          title={`Simulate prompt run for ${prompt.id}`}
                          className="inline-flex items-center gap-1 h-7 px-2 rounded-[4px] border border-hairline bg-canvas text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:bg-accent-primary-muted/40 font-mono text-[10px] uppercase tracking-[0.04em] transition-colors cursor-pointer"
                        >
                          <Play className="h-2.5 w-2.5 fill-current" />
                          <span>Simulate</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

