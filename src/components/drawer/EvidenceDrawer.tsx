import React, { useEffect } from 'react';
import { ExternalLink, Play, Users, X } from 'lucide-react';
import type { BuyerPrompt, EngineName, MentionLog } from '../../types/aeo';
import { ENGINE_NAMES, STAGE_LABELS } from '../../types/aeo';
import { formatShortTimestamp, formatSignedPp } from '../../lib/format';
import {
  EngineChip,
  ProvenanceBadge,
  SentimentBadge,
  TelemetryButton,
} from '../ui/TelemetryPrimitives';

interface EvidenceDrawerProps {
  prompt: BuyerPrompt | null;
  promptLogs: MentionLog[];
  activeEngine: EngineName;
  onSelectEngine: (engine: EngineName) => void;
  onClose: () => void;
  onSimulateRun: (promptId: string, engine: EngineName) => void;
}

export function EvidenceDrawer({
  prompt,
  promptLogs,
  activeEngine,
  onSelectEngine,
  onClose,
  onSimulateRun,
}: EvidenceDrawerProps): React.ReactElement | null {
  useEffect(() => {
    if (!prompt) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [prompt, onClose]);

  if (!prompt) return null;

  const activeLog = promptLogs.find((l) => l.engine === activeEngine) ?? promptLogs[0] ?? null;

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Citation evidence for ${prompt.id}`}
    >
      {/* Overlay Scrim */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(4, 7, 13, 0.72)' }}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside
        className="relative z-10 w-full max-w-[440px] h-full bg-surface border-l border-[rgba(56,189,248,0.45)] shadow-drawer flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-hairline flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[11px] font-medium text-accent-primary px-1.5 py-0.5 rounded-[2px] bg-accent-primary-muted border border-accent-primary/40">
                {prompt.id}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-text-muted">
                {STAGE_LABELS[prompt.stage]}
              </span>
              <span className="font-mono text-[11px] text-text-muted">
                · {prompt.persona}
              </span>
            </div>
            <h3 className="text-[14px] font-semibold text-text-primary leading-snug">
              {prompt.text}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close evidence drawer"
            className="h-7 w-7 shrink-0 rounded-[4px] border border-hairline flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-elevated hover:border-hairline-hover cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Engine Switcher */}
        <div className="px-4 py-2.5 border-b border-hairline bg-canvas/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {ENGINE_NAMES.map((engine) => {
              const log = promptLogs.find((l) => l.engine === engine);
              const selected = activeLog?.engine === engine || (!activeLog && activeEngine === engine);
              return (
                <button
                  key={engine}
                  type="button"
                  onClick={() => onSelectEngine(engine)}
                  className={`h-7 px-2 rounded-[2px] border font-mono text-[11px] transition-colors cursor-pointer ${
                    selected
                      ? 'bg-accent-primary-muted border-accent-primary text-text-primary'
                      : 'bg-surface border-hairline text-text-secondary hover:bg-surface-elevated hover:border-hairline-hover'
                  } ${!log ? 'opacity-50' : ''}`}
                >
                  {engine}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!activeLog ? (
            <div className="telemetry-card p-4 space-y-3 text-center">
              <p className="text-body text-text-secondary">
                No citation snapshot recorded for <span className="font-mono text-text-primary">{activeEngine}</span> yet.
              </p>
              <TelemetryButton
                variant="primary"
                size="action"
                onClick={() => onSimulateRun(prompt.id, activeEngine)}
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Run Prompt on {activeEngine}</span>
              </TelemetryButton>
            </div>
          ) : (
            <>
              {/* Summary Strip */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-canvas border border-hairline rounded-[4px] p-2.5 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                    Role
                  </p>
                  <SentimentBadge role={activeLog.sentimentRole} compact />
                </div>
                <div className="bg-canvas border border-hairline rounded-[4px] p-2.5 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                    SoC Delta
                  </p>
                  <p
                    className={`font-mono text-[13px] font-semibold tabular-nums ${
                      activeLog.previousSocDelta >= 0
                        ? 'text-signal-positive'
                        : 'text-signal-critical'
                    }`}
                  >
                    {formatSignedPp(activeLog.previousSocDelta)}
                  </p>
                </div>
                <div className="bg-canvas border border-hairline rounded-[4px] p-2.5 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                    Rivals
                  </p>
                  <p className="font-mono text-[13px] font-semibold tabular-nums text-text-primary flex items-center gap-1">
                    <Users className="h-3 w-3 text-text-muted" />
                    {activeLog.competitorMentions.length}
                  </p>
                </div>
              </div>

              {/* Meta Bar */}
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-text-muted border-b border-hairline pb-2.5">
                <div className="flex items-center gap-2">
                  <EngineChip engine={activeLog.engine} />
                  <ProvenanceBadge provenance={activeLog.provenance} />
                </div>
                <span className="tabular-nums">{formatShortTimestamp(activeLog.runDate)}</span>
              </div>

              {/* Highlighted Excerpt */}
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                  Captured Answer Excerpt
                </p>
                <div className="bg-canvas border border-hairline rounded-[4px] p-3.5 text-[13px] leading-relaxed text-text-primary font-sans">
                  {activeLog.excerpt}
                </div>
              </div>

              {/* Cited Domains */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                    Cited Domains ({activeLog.citedDomains.length})
                  </p>
                  <span className="font-mono text-[10px] text-text-muted uppercase">
                    Source Trace
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {activeLog.citedDomains.map((domain) => {
                    const isBrandOwned = domain.includes('acmecloud.io');
                    return (
                      <div
                        key={domain}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-[2px] bg-canvas border border-hairline hover:border-white/25 transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <ExternalLink className="h-3 w-3 text-text-muted shrink-0" />
                          <span className="font-mono text-[12px] text-text-primary truncate">
                            {domain}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-[2px] border shrink-0 ${
                            isBrandOwned
                              ? 'text-signal-positive border-signal-positive/35 bg-[#07261D]'
                              : 'text-text-muted border-white/10 bg-surface'
                          }`}
                        >
                          {isBrandOwned ? 'owned' : '3rd-party'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Competitor Overlap */}
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                  Competitor Overlap
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeLog.competitorMentions.map((rival) => (
                    <span
                      key={rival}
                      className="inline-flex items-center px-2 py-1 rounded-[2px] border border-accent-secondary/35 bg-[#2A1D06]/60 font-mono text-[11px] text-accent-secondary"
                    >
                      {rival}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-hairline bg-canvas/50 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-text-muted">
            Log ID: {activeLog?.id ?? 'NONE'}
          </span>
          <TelemetryButton
            variant="primary"
            size="action"
            onClick={() => onSimulateRun(prompt.id, activeLog?.engine ?? activeEngine)}
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Simulate New Run</span>
          </TelemetryButton>
        </div>
      </aside>
    </div>
  );
}

