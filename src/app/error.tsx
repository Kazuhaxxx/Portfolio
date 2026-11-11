"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md">
        <p className="text-cyan-600 dark:text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-4">
          Error
        </p>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Something went wrong
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
          An unexpected error occurred while rendering this page.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 bg-cyan-600 dark:bg-cyan-500 text-white dark:text-neutral-950 font-medium px-5 py-2.5 rounded-lg hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 font-medium px-5 py-2.5 rounded-lg hover:border-cyan-600 dark:hover:border-cyan-500 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
