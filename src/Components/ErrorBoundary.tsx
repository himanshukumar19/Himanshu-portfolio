import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("Uncaught error:", error, errorInfo);
    }
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-5">
          <div className="surface-card max-w-md rounded-xl p-8 text-center">
            <p className="eyebrow">Application Error</p>
            <h1 className="mt-2 text-2xl font-bold text-[var(--fg)]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              An unexpected rendering error occurred. Reloading the page or returning home usually resolves it.
            </p>
            {import.meta.env.DEV && this.state.error && (
              <pre className="mt-4 overflow-x-auto rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-left font-mono text-xs text-red-500">
                {this.state.error.message}
              </pre>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={this.handleReset} className="btn-primary">
                Go Home
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-secondary"
              >
                Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
