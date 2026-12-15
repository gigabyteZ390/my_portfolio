import { lazy, Suspense, useState } from "react";
import type { Dictionary } from "./i18n";
import { SceneErrorBoundary } from "./scene/SceneErrorBoundary";
import { isWebGLAvailable } from "./scene/webgl";

// The scene and three.js load in their own chunk, after the HTML is shown.
const SceneCanvas = lazy(() => import("./scene/SceneCanvas"));

type SceneStatus = "loading" | "ready" | "unavailable";

interface AppProps {
  t: Dictionary;
}

export function App({ t }: AppProps) {
  const [status, setStatus] = useState<SceneStatus>(() =>
    isWebGLAvailable() ? "loading" : "unavailable",
  );

  const statusText = {
    loading: t.sceneLoading,
    ready: t.sceneReady,
    unavailable: t.sceneUnavailable,
  }[status];

  return (
    <>
      <main>
        <h1 className="visually-hidden">{t.heading}</h1>
        <p className="visually-hidden">{t.sceneDescription}</p>
        <p
          role="status"
          className={
            status === "unavailable" ? "scene-message" : "visually-hidden"
          }
        >
          {statusText}
        </p>
      </main>
      {status !== "unavailable" && (
        <SceneErrorBoundary
          onError={() => {
            setStatus("unavailable");
          }}
        >
          <Suspense fallback={null}>
            <SceneCanvas
              onReady={() => {
                setStatus("ready");
              }}
            />
          </Suspense>
        </SceneErrorBoundary>
      )}
    </>
  );
}
