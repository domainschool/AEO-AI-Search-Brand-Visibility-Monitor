import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unexpected rendering error in telemetry workspace.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('AEO & AI-Search Brand Visibility Monitor ErrorBoundary caught:', error);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-canvas text-text-primary flex items-center justify-center p-6">
          <div className="telemetry-card max-w-md w-full p-5 space-y-3 border-signal-critical/40">
            <div className="flex items-center gap-2 text-signal-critical">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <h1 className="text-h2">Telemetry Workspace Error</h1>
            </div>
            <p className="text-body text-text-secondary font-mono text-[12px]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[4px] bg-accent-primary text-text-inverse font-semibold text-[12px] hover:bg-[#5CCAF9]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry Workspace</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

