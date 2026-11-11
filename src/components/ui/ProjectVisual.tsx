import React from "react";

interface ProjectVisualProps {
  slug: string;
  compact?: boolean;
}

export function ProjectVisual({ slug, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? "h-44" : "h-56";

  if (slug === "sortify") {
    return (
      <div
        className={`${heightClass} w-full bg-neutral-100 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-center px-6 overflow-hidden`}
        aria-hidden="true"
      >
        <div className="w-full max-w-md flex items-center justify-between gap-2 text-[11px] font-mono">
          <div className="px-2.5 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-center">
            <div className="text-[9px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-0.5">
              Input
            </div>
            Waste Image
          </div>
          <div className="h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
          <div className="px-3 py-2 rounded-md border border-cyan-600/40 dark:border-cyan-500/40 bg-cyan-500/5 text-cyan-700 dark:text-cyan-400 text-center">
            <div className="text-[9px] uppercase tracking-wider opacity-70 mb-0.5">
              CNN Transfer
            </div>
            TensorFlow / Keras
          </div>
          <div className="h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
          <div className="flex flex-col gap-1">
            {["Cardboard", "Glass", "Metal", "Paper", "Plastic"].map((c) => (
              <span
                key={c}
                className="px-2 py-0.5 rounded border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 text-[10px]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "superstore-dashboard") {
    return (
      <div
        className={`${heightClass} w-full bg-neutral-100 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-center px-6 overflow-hidden`}
        aria-hidden="true"
      >
        <div className="w-full max-w-sm rounded-lg border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {["Sales", "Category", "Region"].map((label) => (
              <div
                key={label}
                className="p-2 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50"
              >
                <div className="text-[9px] font-mono uppercase text-neutral-400 dark:text-neutral-500">
                  {label}
                </div>
                <div className="mt-1 h-1.5 w-10 rounded bg-cyan-600/50 dark:bg-cyan-500/50" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1.3fr_1fr] gap-2">
            <div className="h-14 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50 p-2 flex items-end gap-1.5">
              {[45, 72, 58, 88, 64, 78].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t bg-cyan-600/40 dark:bg-cyan-500/35"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="h-14 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50 p-2 flex flex-col justify-between">
              <div className="h-1.5 w-full rounded bg-neutral-300 dark:bg-neutral-700" />
              <div className="h-1.5 w-4/5 rounded bg-cyan-600/40 dark:bg-cyan-500/40" />
              <div className="h-1.5 w-3/5 rounded bg-neutral-300 dark:bg-neutral-700" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "workflow-automation") {
    return (
      <div
        className={`${heightClass} w-full bg-neutral-100 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-center px-6 overflow-hidden`}
        aria-hidden="true"
      >
        <div className="w-full max-w-md flex items-center justify-between gap-2 text-[11px] font-mono">
          <div className="px-2.5 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-center">
            <div className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 mb-0.5">
              Trigger
            </div>
            Schedule / Event
          </div>
          <div className="h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
          <div className="px-2.5 py-2 rounded-md border border-cyan-600/40 dark:border-cyan-500/40 bg-cyan-500/5 text-cyan-700 dark:text-cyan-400 text-center">
            <div className="text-[9px] uppercase opacity-70 mb-0.5">
              Process
            </div>
            Power Automate
          </div>
          <div className="h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
          <div className="px-2.5 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-center">
            <div className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 mb-0.5">
              Output
            </div>
            Docs / Alerts
          </div>
        </div>
      </div>
    );
  }

  // customer-management
  return (
    <div
      className={`${heightClass} w-full bg-neutral-100 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-center px-6 overflow-hidden`}
      aria-hidden="true"
    >
      <div className="w-full max-w-md flex items-center justify-between gap-2 text-[11px] font-mono">
        <div className="px-2.5 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-center">
          <div className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 mb-0.5">
            Identity
          </div>
          Azure AD B2C
        </div>
        <div className="h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
        <div className="px-2.5 py-2 rounded-md border border-cyan-600/40 dark:border-cyan-500/40 bg-cyan-500/5 text-cyan-700 dark:text-cyan-400 text-center">
          <div className="text-[9px] uppercase opacity-70 mb-0.5">
            Runtime
          </div>
          Cloud Run
        </div>
        <div className="h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
        <div className="px-2.5 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-center">
          <div className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 mb-0.5">
            Database
          </div>
          Firestore
        </div>
      </div>
    </div>
  );
}
