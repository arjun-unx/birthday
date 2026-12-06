"use client";

import { Component, type ReactNode } from "react";

interface Props {
  name: string;
  children: ReactNode;
}
interface State {
  failed: boolean;
}

/**
 * Keeps one broken section (e.g. a misconfigured optional service) from taking
 * down the whole birthday page. The rest of the site keeps working.
 */
export class SectionBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    // Surface it for debugging without exposing details in the UI.
    console.error(`[${this.props.name}] section failed to render`, error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="section-shell py-16 text-center" role="alert">
        <p className="font-serif text-2xl text-cream">This little part didn&apos;t load properly.</p>
        <p className="mt-2 text-sm text-cream/60">Everything else is still here. Try again, or refresh the page in a moment.</p>
        <button type="button" className="btn-ghost mt-5" onClick={() => this.setState({ failed: false })}>
          Try again
        </button>
      </div>
    );
  }
}
