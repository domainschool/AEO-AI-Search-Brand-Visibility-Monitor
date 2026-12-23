import React from 'react';
import { Play, Radio, Search, X } from 'lucide-react';
import type { EngineName, TriageFilters } from '../../types/aeo';
import { ENGINE_NAMES } from '../../types/aeo';
import { PRIMARY_BRAND } from '../../data/mockBenchmark';
import { TelemetryButton } from '../ui/TelemetryPrimitives';

interface TopBarProps {
  filters: TriageFilters;
  totalPrompts: number;
  filteredPromptCount: number;
  onSearchChange: (value: string) => void;
  onToggleEngine: (engine: EngineName) => void;
  onSelectAllEngines: () => void;
  onRunCohort: () => void;
}

export function TopBar({
  filters,
  totalPrompts,
  filteredPromptCount,
  onSearchChange,
  onToggleEngine,
  onSelectAllEngines,
  onRunCohort,
}: TopBarProps): React.ReactElement {
  const allSelected = filters.selectedEngines.length === ENGINE_NAMES.length;

  return (
    <header className="h-12 shrink-0 bg-surface border-b border-hairline px-3 flex items-center justify-between gap-3">
      {/* Brand & Mode Identity */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <span className="h-5 w-5 rounded-[2px] border border-accent-primary/50 bg-accent-primary-muted flex items-center justify-center">
            <Radio className="h-3 w-3 text-accent-primary" />
          </span>
          <span
            className="text-[13px] font-semibold tracking-[-0.01em] text-text-primary hidden sm:inline whitespace-nowrap truncate max-w-[260px] 2xl:max-w-none"
            title="AEO & AI-Search Brand Visibility Monitor"
          >
            AEO &amp; AI-Search Brand Visibility Monitor
          </span>
        </div>

        <span className="h-4 w-px bg-white/10 hidden sm:inline-block" />

        <div className="hidden md:flex items-center gap-1.5 text-[12px]">
          <span className="text-text-muted font-mono uppercase text-[10px] tracking-[0.06em]">
            Brand
          </span>
          <span className="font-semibold text-text-primary">{PRIMARY_BRAND}</span>
        </div>

        <span
          className="inline-flex items-center gap-1 rounded-[2px] border border-signal-info/35 bg-[#0B203A] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-signal-info whitespace-nowrap"
          title="Synthetic local 100-prompt benchmark active (Tier 1 MVP)"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal-info" />
          MOCK {totalPrompts}
        </span>
      </div>

      {/* Center Search & Engine Multi-select */}
      <div className="flex items-center gap-2 flex-1 max-w-[660px] justify-end">
        <div className="relative flex-1 max-w-[280px] min-w-[140px]">
          <Search className="h-3.5 w-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter prompts, IDs, domains..."
            aria-label="Filter prompts and cited domains"
            className="telemetry-input w-full h-7 pl-8 pr-7 text-[12px] font-sans"
          />
          {filters.searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
            >
              <X className="h-3 w-3" />
            </button>
          ) : null}
        </div>

        <div className="hidden lg:flex items-center gap-1 bg-canvas border border-hairline rounded-[4px] p-0.5">
          <button
            type="button"
            onClick={onSelectAllEngines}
            className={`h-[22px] px-2 rounded-[2px] font-mono text-[10px] uppercase tracking-[0.05em] transition-colors cursor-pointer ${
              allSelected
                ? 'bg-accent-primary-muted text-accent-primary border border-accent-primary/40'
                : 'text-text-muted hover:text-text-primary border border-transparent'
            }`}
          >
            All
          </button>
          {ENGINE_NAMES.map((engine) => {
            const active = filters.selectedEngines.includes(engine);
            return (
              <button
                key={engine}
                type="button"
                onClick={() => onToggleEngine(engine)}
                aria-pressed={active}
                className={`h-[22px] px-2 rounded-[2px] font-mono text-[11px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-elevated text-text-primary border border-white/20'
                    : 'text-text-muted hover:text-text-secondary border border-transparent opacity-60'
                }`}
              >
                {engine}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Cohort Action */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden xl:inline font-mono text-[11px] tabular-nums text-text-muted">
          {filteredPromptCount}/{totalPrompts} active
        </span>
        <TelemetryButton variant="primary" size="action" onClick={onRunCohort}>
          <Play className="h-3 w-3 fill-current" />
          <span>Run Cohort</span>
        </TelemetryButton>
      </div>
    </header>
  );
}

