import React from 'react';
import {
  Activity,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileCode2,
  ListFilter,
  Settings,
} from 'lucide-react';
import type { ActiveView } from '../../types/aeo';

interface LeftNavProps {
  activeView: ActiveView;
  expanded: boolean;
  openSchemaCount: number;
  onSelectView: (view: ActiveView) => void;
  onToggleExpand: () => void;
}

const NAV_ITEMS: ReadonlyArray<{
  id: ActiveView;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', Icon: Activity },
  { id: 'benchmark', label: 'Prompt Benchmark', Icon: ListFilter },
  { id: 'schema', label: 'Schema & Fix Queue', Icon: FileCode2 },
  { id: 'settings', label: 'Exports & Settings', Icon: Settings },
  { id: 'about', label: 'About & Guide', Icon: BookOpen },
];

export function LeftNav({
  activeView,
  expanded,
  openSchemaCount,
  onSelectView,
  onToggleExpand,
}: LeftNavProps): React.ReactElement {
  return (
    <nav
      aria-label="Primary navigation"
      className={`shrink-0 bg-surface border-r border-hairline flex flex-col justify-between transition-[width] duration-150 ${
        expanded ? 'w-[200px]' : 'w-14'
      }`}
    >
      <div className="p-2 flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectView(id)}
              title={expanded ? undefined : label}
              className={`relative h-8 flex items-center gap-2.5 rounded-[4px] border transition-colors cursor-pointer ${
                expanded ? 'px-2.5 justify-start' : 'px-0 justify-center'
              } ${
                isActive
                  ? 'bg-accent-primary-muted text-text-primary border-accent-primary/40'
                  : 'bg-transparent text-text-secondary border-transparent hover:bg-surface-elevated hover:text-text-primary'
              }`}
            >
              {isActive ? (
                <span className="absolute left-0 top-1 bottom-1 w-[2px] bg-accent-primary rounded-r-[2px]" />
              ) : null}
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-accent-primary' : 'text-text-muted'
                }`}
              />
              {expanded ? (
                <span className="text-[12px] font-medium truncate flex-1 text-left">
                  {label}
                </span>
              ) : null}
              {expanded && id === 'schema' && openSchemaCount > 0 ? (
                <span className="font-mono text-[10px] tabular-nums px-1.5 py-0.5 rounded-[2px] bg-canvas border border-hairline text-accent-secondary">
                  {openSchemaCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="p-2 border-t border-hairline flex flex-col gap-2">
        {expanded ? (
          <div className="px-2 py-1.5 rounded-[2px] bg-canvas border border-hairline">
            <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
              Telemetry Tier
            </p>
            <p className="font-mono text-[11px] text-accent-primary mt-0.5">
              TIER 1 · LOCAL STATE
            </p>
          </div>
        ) : null}

        <button
          type="button"
          onClick={onToggleExpand}
          aria-label={expanded ? 'Collapse navigation rail' : 'Expand navigation rail'}
          className="h-7 w-full flex items-center justify-center gap-1.5 rounded-[4px] border border-transparent text-text-muted hover:text-text-primary hover:bg-surface-elevated hover:border-hairline transition-colors cursor-pointer"
        >
          {expanded ? (
            <>
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="font-mono text-[10px] uppercase tracking-[0.05em]">
                Collapse
              </span>
            </>
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </nav>
  );
}

