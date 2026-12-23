import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import type { ToastItem } from '../../types/aeo';

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps): React.ReactElement | null {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[320px] max-w-[calc(100vw-2rem)]"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const stripe =
          toast.tone === 'positive'
            ? 'border-l-2 border-l-signal-positive'
            : toast.tone === 'caution'
              ? 'border-l-2 border-l-signal-caution'
              : 'border-l-2 border-l-accent-primary';
        const Icon =
          toast.tone === 'positive'
            ? CheckCircle2
            : toast.tone === 'caution'
              ? AlertTriangle
              : Info;
        const iconColor =
          toast.tone === 'positive'
            ? 'text-signal-positive'
            : toast.tone === 'caution'
              ? 'text-signal-caution'
              : 'text-accent-primary';

        return (
          <div
            key={toast.id}
            className={`bg-surface-elevated border border-hairline-hover rounded-[4px] p-3 flex items-start gap-2.5 shadow-drawer ${stripe}`}
          >
            <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold text-text-primary leading-tight">
                {toast.title}
              </p>
              {toast.description ? (
                <p className="text-[11px] font-mono text-text-secondary mt-1 leading-snug">
                  {toast.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="text-text-muted hover:text-text-primary p-0.5 rounded-[2px]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

