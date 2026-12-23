import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Sparkles } from 'lucide-react';
import type { SchemaAuditItem, SchemaStatus } from '../../types/aeo';
import { SCHEMA_STATUSES } from '../../types/aeo';
import {
  EffortBadge,
  SchemaStatusBadge,
  TelemetryButton,
} from '../ui/TelemetryPrimitives';

interface SchemaQueueViewProps {
  items: SchemaAuditItem[];
  projectedLift: number;
  remainingLift: number;
  onUpdateStatus: (id: string, status: SchemaStatus) => void;
  onNotifyCopy: (id: string) => void;
}

const EFFORT_WEIGHT: Record<SchemaAuditItem['effortLevel'], number> = {
  Low: 1,
  Medium: 2,
  High: 3,
};

export function SchemaQueueView({
  items,
  projectedLift,
  remainingLift,
  onUpdateStatus,
  onNotifyCopy,
}: SchemaQueueViewProps): React.ReactElement {
  const [statusFilter, setStatusFilter] = useState<SchemaStatus | 'All'>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sortedItems = [...items]
    .filter((item) => statusFilter === 'All' || item.status === statusFilter)
    .sort((a, b) => {
      const scoreA = a.impactScore / EFFORT_WEIGHT[a.effortLevel];
      const scoreB = b.impactScore / EFFORT_WEIGHT[b.effortLevel];
      return scoreB - scoreA;
    });

  const handleCopy = async (item: SchemaAuditItem) => {
    try {
      await navigator.clipboard.writeText(item.recommendedFix);
    } catch {
      const area = document.createElement('textarea');
      area.value = item.recommendedFix;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedId(item.id);
    onNotifyCopy(item.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === item.id ? null : prev));
    }, 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
            Prioritized by Impact Score ÷ Effort
          </p>
          <h1 className="text-h1 text-text-primary mt-0.5">
            Schema &amp; Fix Queue
          </h1>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#07261D] border border-signal-positive/35 text-signal-positive">
            <Sparkles className="h-3 w-3" />
            Applied Lift: +{projectedLift.toFixed(1)} pp
          </span>
          <span className="px-2.5 py-1 rounded-[2px] bg-surface border border-hairline text-text-secondary">
            Remaining: +{remainingLift.toFixed(1)} pp
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {(['All', ...SCHEMA_STATUSES] as const).map((status) => {
          const active = statusFilter === status;
          const count =
            status === 'All'
              ? items.length
              : items.filter((item) => item.status === status).length;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`h-7 px-2.5 rounded-[4px] border font-mono text-[11px] transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                active
                  ? 'bg-accent-primary-muted border-accent-primary/50 text-text-primary'
                  : 'bg-surface border-hairline text-text-secondary hover:bg-surface-elevated hover:border-hairline-hover'
              }`}
            >
              <span>{status}</span>
              <span className="text-text-muted tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Schema Diff Cards */}
      <div className="grid grid-cols-1 gap-3">
        {sortedItems.map((item) => {
          const isFixed = item.status === 'Fixed';
          const isCopied = copiedId === item.id;
          return (
            <article
              key={item.id}
              className={`telemetry-card-interactive overflow-hidden ${
                isFixed ? 'border-l-2 border-l-signal-positive' : ''
              }`}
            >
              {/* Top Row */}
              <div className="p-3.5 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-surface">
                <div className="flex items-center gap-2 min-w-0 flex-wrap">
                  <span className="font-mono text-[11px] text-accent-primary px-1.5 py-0.5 rounded-[2px] bg-accent-primary-muted border border-accent-primary/35">
                    {item.id}
                  </span>
                  <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-[2px] bg-canvas border border-hairline text-text-primary">
                    {item.schemaType}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[12px] text-text-secondary truncate max-w-[340px]">
                    <ExternalLink className="h-3 w-3 text-text-muted shrink-0" />
                    {item.pageUrl}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <span className="font-mono text-[11px] tabular-nums text-text-secondary">
                    Impact <strong className="text-text-primary">{item.impactScore}</strong>
                  </span>
                  <EffortBadge effort={item.effortLevel} />
                  <SchemaStatusBadge status={item.status} />
                </div>
              </div>

              {/* Middle Diff Preview */}
              <div className="p-3.5 space-y-2.5 bg-canvas/35">
                <p className="text-[12px] text-text-secondary">
                  Missing field:{' '}
                  <span className="font-mono text-text-primary font-medium">
                    {item.missingField}
                  </span>
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                      Current Markup
                    </span>
                    <pre className="p-2.5 rounded-[2px] bg-canvas border border-hairline font-mono text-[11px] text-text-muted overflow-x-auto leading-relaxed">
                      {item.currentSnippet}
                    </pre>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-signal-positive">
                      Recommended JSON-LD Patch
                    </span>
                    <pre className="p-2.5 rounded-[2px] bg-[#061312] border border-signal-positive/25 font-mono text-[11px] text-text-primary overflow-x-auto leading-relaxed max-h-[180px]">
                      {item.recommendedFix}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Footer Controls */}
              <div className="px-3.5 py-2.5 border-t border-hairline bg-surface flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-text-muted mr-1">
                    Status:
                  </span>
                  {SCHEMA_STATUSES.map((status) => {
                    const active = item.status === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => onUpdateStatus(item.id, status)}
                        className={`h-7 px-2 rounded-[2px] border font-mono text-[11px] transition-colors cursor-pointer ${
                          active
                            ? status === 'Fixed'
                              ? 'bg-[#07261D] border-signal-positive text-signal-positive'
                              : status === 'In Review'
                                ? 'bg-[#2A1D06] border-accent-secondary text-accent-secondary'
                                : 'bg-surface-elevated border-accent-primary text-text-primary'
                            : 'bg-canvas border-hairline text-text-muted hover:text-text-primary hover:border-hairline-hover'
                        }`}
                      >
                        {status}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] tabular-nums text-signal-positive">
                    Est. +{item.estimatedSocLift.toFixed(1)} pp SoC
                  </span>
                  <TelemetryButton
                    variant={isCopied ? 'secondary' : 'primary'}
                    onClick={() => void handleCopy(item)}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-signal-positive" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy JSON-LD</span>
                      </>
                    )}
                  </TelemetryButton>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

