import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import type {
  ActiveView,
  BuyerPrompt,
  CohortMetrics,
  FunnelStage,
  MentionLog,
} from '../../types/aeo';
import { STAGE_LABELS } from '../../types/aeo';
import { formatPercent, formatRelativeDate, formatSignedPp } from '../../lib/format';
import { getPrimaryLogForPrompt } from '../../lib/metrics';
import {
  EngineChip,
  SectionHeader,
  SentimentBadge,
  TelemetryButton,
} from '../ui/TelemetryPrimitives';

interface OverviewViewProps {
  metrics: CohortMetrics;
  filteredPrompts: BuyerPrompt[];
  latestByPrompt: Map<string, MentionLog[]>;
  fixedSchemaCount: number;
  totalSchemaCount: number;
  onSelectStage: (stage: FunnelStage) => void;
  onOpenEvidence: (promptId: string) => void;
  onNavigate: (view: ActiveView) => void;
}

export function OverviewView({
  metrics,
  filteredPrompts,
  latestByPrompt,
  fixedSchemaCount,
  totalSchemaCount,
  onSelectStage,
  onOpenEvidence,
  onNavigate,
}: OverviewViewProps): React.ReactElement {
  const maxCompetitorSoc = Math.max(
    1,
    ...metrics.competitorRows.map((row) => row.socPercent)
  );

  // High-priority excluded or caveated prompts for fast triage
  const priorityGaps = filteredPrompts
    .map((prompt) => {
      const pLogs = latestByPrompt.get(prompt.id) ?? [];
      const primaryLog = getPrimaryLogForPrompt(pLogs);
      const excludedCount = pLogs.filter((l) => l.sentimentRole === 'excluded').length;
      return { prompt, primaryLog, excludedCount };
    })
    .filter((item) => item.primaryLog !== undefined && (item.excludedCount > 0 || item.primaryLog.sentimentRole === 'caveated'))
    .sort((a, b) => {
      if (b.excludedCount !== a.excludedCount) return b.excludedCount - a.excludedCount;
      return b.prompt.priorityWeight - a.prompt.priorityWeight;
    })
    .slice(0, 8);

  const gapPositive = metrics.competitorGap >= 0;

  return (
    <div className="space-y-4">
      {/* View Title */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
            Visibility Telemetry · Cohort Snapshot
          </p>
          <h1 className="text-h1 text-text-primary mt-0.5">
            Overview Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-text-secondary tabular-nums">
          <span className="px-2 py-1 rounded-[2px] bg-surface border border-hairline">
            {metrics.totalPrompts} Prompts
          </span>
          <span className="px-2 py-1 rounded-[2px] bg-surface border border-hairline">
            {metrics.totalLogs} Engine Logs
          </span>
        </div>
      </div>

      {/* 4 Hairline KPI Tiles */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="telemetry-card p-3 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
              Share-of-Citation
            </span>
            <span className="font-mono text-[10px] text-accent-primary">SoC</span>
          </div>
          <div className="font-mono text-kpi tabular-nums text-text-primary">
            {formatPercent(metrics.shareOfCitation)}
          </div>
          <p className="font-mono text-[11px] text-text-muted tabular-nums">
            {metrics.brandMentions} / {metrics.totalCategoryMentions} category mentions
          </p>
        </div>

        <div className="telemetry-card p-3 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
              Recommendation Rate
            </span>
            <CheckCircle2 className="h-3.5 w-3.5 text-signal-positive" />
          </div>
          <div className="font-mono text-kpi tabular-nums text-text-primary">
            {formatPercent(metrics.recommendationRate)}
          </div>
          <p className="font-mono text-[11px] text-text-muted tabular-nums">
            {metrics.sentimentCounts.recommended} recommended · {metrics.excludedCount} excluded
          </p>
        </div>

        <div className="telemetry-card p-3 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
              Top Rival Gap
            </span>
            {gapPositive ? (
              <TrendingUp className="h-3.5 w-3.5 text-signal-positive" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 text-signal-critical" />
            )}
          </div>
          <div
            className={`font-mono text-kpi tabular-nums ${
              gapPositive ? 'text-signal-positive' : 'text-signal-critical'
            }`}
          >
            {formatSignedPp(metrics.competitorGap)}
          </div>
          <p className="font-mono text-[11px] text-text-muted tabular-nums">
            vs {metrics.topRivalName} ({formatPercent(metrics.topRivalSoc)})
          </p>
        </div>

        <div className="telemetry-card p-3 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
              Projected Schema Lift
            </span>
            <span className="font-mono text-[10px] text-accent-secondary tabular-nums">
              {fixedSchemaCount}/{totalSchemaCount} Fixed
            </span>
          </div>
          <div
            className={`font-mono text-kpi tabular-nums ${
              metrics.projectedSchemaLift > 0
                ? 'text-signal-positive'
                : 'text-text-primary'
            }`}
          >
            +{metrics.projectedSchemaLift.toFixed(1)} pp
          </div>
          <p className="font-mono text-[11px] text-text-muted tabular-nums">
            +{metrics.potentialRemainingLift.toFixed(1)} pp remaining in queue
          </p>
        </div>
      </section>

      {/* Analytics Band */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Competitor SoC Comparison */}
        <div className="telemetry-card p-4 space-y-3">
          <SectionHeader
            title="Competitor Share-of-Citation"
            subtitle="Mentions normalized against total category citation pool"
          />

          <div className="space-y-2.5 pt-1">
            {metrics.competitorRows.map((row) => {
              const barWidth = Math.max(2, (row.socPercent / maxCompetitorSoc) * 100);
              return (
                <div key={row.brand} className="space-y-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-[1px] ${
                          row.isPrimary ? 'bg-accent-primary' : 'bg-accent-secondary/75'
                        }`}
                      />
                      <span
                        className={
                          row.isPrimary
                            ? 'font-semibold text-text-primary'
                            : 'text-text-secondary'
                        }
                      >
                        {row.brand}
                      </span>
                      {row.isPrimary ? (
                        <span className="font-mono text-[10px] uppercase tracking-[0.05em] px-1 py-0.5 rounded-[2px] border border-accent-primary/40 bg-accent-primary-muted text-accent-primary leading-none">
                          Target
                        </span>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums">
                      <span className="text-text-muted">{row.mentions}</span>
                      <span
                        className={
                          row.isPrimary
                            ? 'text-accent-primary font-semibold w-12 text-right'
                            : 'text-text-primary w-12 text-right'
                        }
                      >
                        {formatPercent(row.socPercent)}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-canvas border border-hairline rounded-[2px] overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-200 ${
                        row.isPrimary ? 'bg-accent-primary' : 'bg-accent-secondary/65'
                      }`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Funnel Stage Coverage */}
        <div className="telemetry-card p-4 space-y-3">
          <SectionHeader
            title="Funnel Stage Citation Coverage"
            subtitle="Click any stage to isolate prompts and inspect exclusions"
          />

          <div className="space-y-2 pt-1">
            {metrics.funnelRows.map((row) => {
              const lowCoverage = row.socPercent < 20;
              return (
                <button
                  key={row.stage}
                  type="button"
                  onClick={() => onSelectStage(row.stage)}
                  className="w-full text-left p-2 rounded-[4px] border border-hairline bg-canvas/60 hover:bg-surface-elevated hover:border-hairline-hover transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-text-primary font-medium truncate">
                        {row.label}
                      </span>
                      <span className="font-mono text-[10px] text-text-muted tabular-nums">
                        {row.promptCount} prompts
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums shrink-0">
                      {row.excludedCount > 0 ? (
                        <span className="text-signal-critical">
                          {row.excludedCount} excl
                        </span>
                      ) : null}
                      <span
                        className={`font-semibold w-11 text-right ${
                          lowCoverage ? 'text-signal-caution' : 'text-signal-positive'
                        }`}
                      >
                        {formatPercent(row.socPercent)}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-surface border border-white/5 rounded-[2px] overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-200 ${
                        lowCoverage ? 'bg-signal-caution' : 'bg-signal-positive'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(2, row.socPercent * 2.5))}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Priority Exclusions & Evidence Loop */}
      <section className="telemetry-card overflow-hidden">
        <div className="p-4 border-b border-hairline flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-h2 text-text-primary flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-signal-critical" />
              High-Priority Visibility Gaps
            </h2>
            <p className="text-meta font-sans text-text-muted mt-0.5">
              Click any row to open the Citation Evidence Drawer and inspect source excerpts
            </p>
          </div>
          <TelemetryButton onClick={() => onNavigate('benchmark')}>
            <span>Open Full 100-Prompt Matrix</span>
            <ArrowRight className="h-3 w-3" />
          </TelemetryButton>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-canvas/70 border-b border-hairline font-mono text-[11px] uppercase tracking-[0.05em] text-text-secondary">
                <th className="py-2 px-3 font-medium">ID</th>
                <th className="py-2 px-3 font-medium">Buyer-Intent Prompt</th>
                <th className="py-2 px-3 font-medium">Stage</th>
                <th className="py-2 px-3 font-medium">Engine</th>
                <th className="py-2 px-3 font-medium">Status</th>
                <th className="py-2 px-3 font-medium text-right">Last Run</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {priorityGaps.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 px-3 text-center text-body text-text-muted"
                  >
                    No excluded or caveated prompts match the active filters.
                  </td>
                </tr>
              ) : (
                priorityGaps.map(({ prompt, primaryLog }) => (
                  <tr
                    key={prompt.id}
                    onClick={() => onOpenEvidence(prompt.id)}
                    className="min-h-[40px] hover:bg-surface-elevated transition-colors cursor-pointer"
                  >
                    <td className="py-2 px-3 font-mono text-[11px] text-accent-primary whitespace-nowrap">
                      {prompt.id}
                    </td>
                    <td className="py-2 px-3 text-[13px] text-text-primary max-w-[420px] truncate">
                      {prompt.text}
                    </td>
                    <td className="py-2 px-3 font-mono text-[11px] text-text-secondary whitespace-nowrap">
                      {STAGE_LABELS[prompt.stage]}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      {primaryLog ? <EngineChip engine={primaryLog.engine} /> : null}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      {primaryLog ? <SentimentBadge role={primaryLog.sentimentRole} /> : null}
                    </td>
                    <td className="py-2 px-3 font-mono text-[11px] text-text-muted tabular-nums text-right whitespace-nowrap">
                      {primaryLog ? formatRelativeDate(primaryLog.runDate) : '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

