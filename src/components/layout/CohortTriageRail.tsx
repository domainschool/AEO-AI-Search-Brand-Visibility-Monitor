import React from 'react';
import { AlertTriangle, RotateCcw, TrendingDown, XCircle } from 'lucide-react';
import type { FunnelStage, SentimentRole, TriageFilters } from '../../types/aeo';
import {
  FUNNEL_STAGES,
  SENTIMENT_LABELS,
  SENTIMENT_ROLES,
  STAGE_LABELS,
} from '../../types/aeo';

interface CohortTriageRailProps {
  filters: TriageFilters;
  totalPrompts: number;
  stageCounts: Record<FunnelStage, number>;
  excludedPrompts: number;
  driftPrompts: number;
  sentimentCounts: Record<SentimentRole, number>;
  onSelectStage: (stage: FunnelStage | 'all') => void;
  onSelectSentiment: (sentiment: SentimentRole | 'all') => void;
  onToggleExcludedOnly: () => void;
  onToggleHighDriftOnly: () => void;
  onResetFilters: () => void;
}

export function CohortTriageRail({
  filters,
  totalPrompts,
  stageCounts,
  excludedPrompts,
  driftPrompts,
  sentimentCounts,
  onSelectStage,
  onSelectSentiment,
  onToggleExcludedOnly,
  onToggleHighDriftOnly,
  onResetFilters,
}: CohortTriageRailProps): React.ReactElement {
  const hasActiveFilters =
    filters.selectedStage !== 'all' ||
    filters.selectedSentiment !== 'all' ||
    filters.excludedOnly ||
    filters.highDriftOnly ||
    filters.searchQuery.trim().length > 0;

  return (
    <aside
      aria-label="Cohort triage rail"
      className="hidden xl:flex w-[248px] shrink-0 bg-canvas border-r border-hairline flex-col overflow-y-auto"
    >
      <div className="px-3 py-2.5 border-b border-hairline flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
          Cohort Triage
        </span>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.05em] text-accent-primary hover:underline cursor-pointer"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Reset
          </button>
        ) : null}
      </div>

      {/* Funnel Stages */}
      <div className="border-b border-hairline py-2">
        <div className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
          Funnel Stage
        </div>
        <div className="flex flex-col">
          <button
            type="button"
            onClick={() => onSelectStage('all')}
            className={`relative h-8 px-3 flex items-center justify-between text-[12px] transition-colors cursor-pointer ${
              filters.selectedStage === 'all'
                ? 'bg-accent-primary-muted text-text-primary'
                : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'
            }`}
          >
            {filters.selectedStage === 'all' ? (
              <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent-primary" />
            ) : null}
            <span>All Stages</span>
            <span className="font-mono text-[11px] tabular-nums text-text-muted">
              {totalPrompts}
            </span>
          </button>

          {FUNNEL_STAGES.map((stage) => {
            const active = filters.selectedStage === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => onSelectStage(stage)}
                className={`relative h-8 px-3 flex items-center justify-between text-[12px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-accent-primary-muted text-text-primary'
                    : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'
                }`}
              >
                {active ? (
                  <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent-primary" />
                ) : null}
                <span className="truncate pr-2">{STAGE_LABELS[stage]}</span>
                <span className="font-mono text-[11px] tabular-nums text-text-muted">
                  {stageCounts[stage]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Anomaly Toggles */}
      <div className="border-b border-hairline p-3 space-y-2">
        <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted flex items-center gap-1.5">
          <AlertTriangle className="h-3 w-3 text-accent-secondary" />
          Anomaly Signals
        </div>

        <button
          type="button"
          onClick={onToggleExcludedOnly}
          aria-pressed={filters.excludedOnly}
          className={`w-full h-8 px-2.5 rounded-[4px] border flex items-center justify-between text-[12px] transition-colors cursor-pointer ${
            filters.excludedOnly
              ? 'bg-[#2B0B15] border-signal-critical/60 text-signal-critical'
              : 'bg-surface border-hairline text-text-secondary hover:bg-surface-elevated hover:border-hairline-hover'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <XCircle className="h-3.5 w-3.5 shrink-0" />
            Excluded Only
          </span>
          <span className="font-mono text-[11px] tabular-nums">{excludedPrompts}</span>
        </button>

        <button
          type="button"
          onClick={onToggleHighDriftOnly}
          aria-pressed={filters.highDriftOnly}
          className={`w-full h-8 px-2.5 rounded-[4px] border flex items-center justify-between text-[12px] transition-colors cursor-pointer ${
            filters.highDriftOnly
              ? 'bg-[#282107] border-signal-caution/60 text-signal-caution'
              : 'bg-surface border-hairline text-text-secondary hover:bg-surface-elevated hover:border-hairline-hover'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <TrendingDown className="h-3.5 w-3.5 shrink-0" />
            Drift &gt; 10%
          </span>
          <span className="font-mono text-[11px] tabular-nums">{driftPrompts}</span>
        </button>
      </div>

      {/* Signal Role Breakdown Filter */}
      <div className="p-3 space-y-1.5">
        <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted pb-1">
          Signal Role Filter
        </div>
        <button
          type="button"
          onClick={() => onSelectSentiment('all')}
          className={`w-full h-7 px-2 rounded-[2px] border flex items-center justify-between font-mono text-[11px] transition-colors cursor-pointer ${
            filters.selectedSentiment === 'all'
              ? 'bg-accent-primary-muted border-accent-primary/40 text-text-primary'
              : 'border-transparent text-text-secondary hover:bg-surface-elevated'
          }`}
        >
          <span>ALL ROLES</span>
          <span className="tabular-nums text-text-muted">
            {sentimentCounts.recommended +
              sentimentCounts.compared +
              sentimentCounts.caveated +
              sentimentCounts.excluded}
          </span>
        </button>

        {SENTIMENT_ROLES.map((role) => {
          const active = filters.selectedSentiment === role;
          const dotColor =
            role === 'recommended'
              ? 'bg-signal-positive'
              : role === 'compared'
                ? 'bg-signal-info'
                : role === 'caveated'
                  ? 'bg-signal-caution'
                  : 'bg-signal-critical';
          return (
            <button
              key={role}
              type="button"
              onClick={() => onSelectSentiment(role)}
              className={`w-full h-7 px-2 rounded-[2px] border flex items-center justify-between font-mono text-[11px] transition-colors cursor-pointer ${
                active
                  ? 'bg-accent-primary-muted border-accent-primary/40 text-text-primary'
                  : 'border-transparent text-text-secondary hover:bg-surface-elevated'
              }`}
            >
              <span className="inline-flex items-center gap-2 uppercase">
                <span className={`h-1.5 w-1.5 rounded-[1px] ${dotColor}`} />
                {SENTIMENT_LABELS[role]}
              </span>
              <span className="tabular-nums text-text-muted">
                {sentimentCounts[role]}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

