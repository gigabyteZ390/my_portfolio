import { Component, type ReactNode } from "react";

interface SceneErrorBoundaryProps {
  children: ReactNode;
  /** Called once when the scene fails (chunk not loaded, WebGL context refused). */
  onError: () => void;
}

interface SceneErrorBoundaryState {
  failed: boolean;
}

/**
 * Catches a failure of the 3D scene so that the HTML layer keeps working and
 * shows its message instead of a blank page.
 */
export class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  override state: SceneErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { failed: true };
  }

  override componentDidCatch() {
    this.props.onError();
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}
