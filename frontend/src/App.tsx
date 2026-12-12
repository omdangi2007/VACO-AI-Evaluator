import { useEffect, useState } from "react";
import { fetchHealth, type HealthResponse } from "./api/client";

type ConnectionState =
  | { kind: "checking" }
  | { kind: "connected"; data: HealthResponse }
  | { kind: "offline"; message: string };

export function App() {
  const [backendStatus, setBackendStatus] = useState<ConnectionState>({
    kind: "checking",
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchHealth(controller.signal)
      .then((data) => {
        setBackendStatus({ kind: "connected", data });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setBackendStatus({
          kind: "offline",
          message:
            error instanceof Error
              ? error.message
              : "Unable to reach backend API",
        });
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-4 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-700 uppercase">
          VACO Subject Only • Phase 0 Setup
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          VACO AI Evaluator
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Frontend foundation initialized with React, TypeScript, Vite, and
          Tailwind CSS. Application features will be built incrementally in
          upcoming phases.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium tracking-wider text-slate-500 uppercase">
              Backend API Status
            </span>
            {backendStatus.kind === "checking" && (
              <span className="text-xs font-medium text-amber-600">
                Checking...
              </span>
            )}
            {backendStatus.kind === "connected" && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Connected
              </span>
            )}
            {backendStatus.kind === "offline" && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <span className="h-2 w-2 rounded-full bg-slate-400" />
                Not running (independent mode)
              </span>
            )}
          </div>

          {backendStatus.kind === "connected" && (
            <p className="mt-2 text-xs text-slate-600">
              {backendStatus.data.service} ({backendStatus.data.environment})
            </p>
          )}
          {backendStatus.kind === "offline" && (
            <p className="mt-2 text-xs text-slate-500">
              {backendStatus.message}. Start the FastAPI server on port 8000 to
              verify live API connectivity.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
