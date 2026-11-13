import { Component, type ErrorInfo, type ReactNode } from 'react';

type ErrorBoundaryProps = {
  children: ReactNode;
  /** Changing this value (e.g. the active tab) clears a previous error. */
  resetKey?: string;
};

type ErrorBoundaryState = { hasError: boolean };

/** Keeps the header, navigation and footer usable if a tab page fails to render. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio page failed to render.', error, info.componentStack);
  }

  componentDidUpdate(previousProps: ErrorBoundaryProps, previousState: ErrorBoundaryState) {
    // Only clear an error caught before this update; an error caught while switching to a
    // failing tab must stay, or that page would render (and throw) a second time.
    if (previousState.hasError && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section className="section container error-fallback" role="alert">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-number">ERR</span> / PAGE UNAVAILABLE
            </p>
            <h1>This page could not be displayed.</h1>
          </div>
          <p className="section-description">
            Something went wrong while loading this section. Reload the page or pick another tab
            from the navigation above.
          </p>
        </div>
        <button
          type="button"
          className="button button-primary"
          onClick={() => window.location.reload()}
        >
          <span>Reload page</span>
        </button>
      </section>
    );
  }
}
