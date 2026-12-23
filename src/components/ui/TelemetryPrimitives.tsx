import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitCompare,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type {
  EffortLevel,
  EngineName,
  ProvenanceType,
  SchemaStatus,
  SentimentRole,
} from '../../types/aeo';
import { SENTIMENT_LABELS } from '../../types/aeo';

interface SentimentBadgeProps {
  role: SentimentRole;
  compact?: boolean;
}

const SENTIMENT_CONFIG: Record<
  SentimentRole,
  { colorClass: string; bgClass: string; borderClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  recommended: {
    colorClass: 'text-signal-positive',
    bgClass: 'bg-[#07261D]',
    borderClass: 'border-signal-positive/35',
    Icon: CheckCircle2,
  },
  compared: {
    colorClass: 'text-signal-info',
    bgClass: 'bg-[#0B203A]',
    borderClass: 'border-signal-info/35',
    Icon: GitCompare,
  },
  caveated: {
    colorClass: 'text-signal-caution',
    bgClass: 'bg-[#282107]',
    borderClass: 'border-signal-caution/35',
    Icon: AlertTriangle,
  },
  excluded: {
    colorClass: 'text-signal-critical',
    bgClass: 'bg-[#2B0B15]',
    borderClass: 'border-signal-critical/35',
    Icon: XCircle,
  },
};

export function SentimentBadge({ role, compact = false }: SentimentBadgeProps): React.ReactElement {
  const { colorClass, bgClass, borderClass, Icon } = SENTIMENT_CONFIG[role];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] leading-none whitespace-nowrap ${colorClass} ${bgClass} ${borderClass}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      <span>{compact ? SENTIMENT_LABELS[role].slice(0, 4) : SENTIMENT_LABELS[role]}</span>
    </span>
  );
}

interface EngineChipProps {
  engine: EngineName;
}

const ENGINE_TONES: Record<EngineName, string> = {
  ChatGPT: 'text-text-primary border-white/15 bg-surface-elevated',
  Perplexity: 'text-accent-primary border-accent-primary/30 bg-accent-primary-muted/60',
  Gemini: 'text-signal-info border-signal-info/30 bg-[#0B203A]/70',
  Claude: 'text-accent-secondary border-accent-secondary/30 bg-[#2A1D06]/70',
};

export function EngineChip({ engine }: EngineChipProps): React.ReactElement {
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none tracking-[0.02em] whitespace-nowrap ${ENGINE_TONES[engine]}`}
    >
      {engine}
    </span>
  );
}

interface ProvenanceBadgeProps {
  provenance: ProvenanceType;
}

export function ProvenanceBadge({ provenance }: ProvenanceBadgeProps): React.ReactElement {
  const style =
    provenance === 'grounded'
      ? 'text-signal-positive border-signal-positive/35 bg-[#07261D]'
      : provenance === 'cached'
        ? 'text-accent-secondary border-accent-secondary/35 bg-[#2A1D06]'
        : 'text-signal-info border-signal-info/35 bg-[#0B203A]';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] leading-none ${style}`}
    >
      <ShieldAlert className="h-2.5 w-2.5 shrink-0" />
      <span>{provenance}</span>
    </span>
  );
}

interface StatusBadgeProps {
  status: SchemaStatus;
}

export function SchemaStatusBadge({ status }: StatusBadgeProps): React.ReactElement {
  const classes =
    status === 'Fixed'
      ? 'text-signal-positive border-signal-positive/40 bg-[#07261D]'
      : status === 'In Review'
        ? 'text-accent-secondary border-accent-secondary/40 bg-[#2A1D06]'
        : 'text-text-secondary border-white/15 bg-canvas';
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.05em] leading-none ${classes}`}
    >
      {status}
    </span>
  );
}

interface EffortBadgeProps {
  effort: EffortLevel;
}

export function EffortBadge({ effort }: EffortBadgeProps): React.ReactElement {
  const classes =
    effort === 'Low'
      ? 'text-signal-positive border-signal-positive/30 bg-[#07261D]/60'
      : effort === 'Medium'
        ? 'text-signal-caution border-signal-caution/30 bg-[#282107]/60'
        : 'text-signal-critical border-signal-critical/30 bg-[#2B0B15]/60';
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.05em] leading-none ${classes}`}
    >
      {effort} Effort
    </span>
  );
}

interface TelemetryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'toolbar' | 'action';
}

export function TelemetryButton({
  variant = 'secondary',
  size = 'toolbar',
  className = '',
  type = 'button',
  ...props
}: TelemetryButtonProps): React.ReactElement {
  const sizeClass = size === 'action' ? 'h-8 px-3 text-[12px]' : 'h-7 px-2.5 text-[12px]';
  const variantClass =
    variant === 'primary'
      ? 'bg-accent-primary text-text-inverse border border-accent-primary font-semibold hover:bg-[#5CCAF9] disabled:opacity-40'
      : variant === 'ghost'
        ? 'bg-transparent text-text-secondary border border-transparent hover:bg-surface-elevated hover:text-text-primary hover:border-hairline disabled:opacity-40'
        : 'bg-surface text-text-primary border border-hairline hover:bg-surface-elevated hover:border-hairline-hover disabled:opacity-40';

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-1.5 rounded-[4px] whitespace-nowrap transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`}
      {...props}
    />
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({ title, subtitle, rightSlot }: SectionHeaderProps): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-hairline">
      <div>
        <h2 className="text-h2 text-text-primary">{title}</h2>
        {subtitle ? <p className="text-meta font-sans text-text-muted mt-0.5">{subtitle}</p> : null}
      </div>
      {rightSlot ? <div className="flex items-center gap-2">{rightSlot}</div> : null}
    </div>
  );
}

