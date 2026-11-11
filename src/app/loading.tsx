export default function Loading() {
  return (
    <div
      className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
        <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-500 animate-pulse" aria-hidden="true" />
        <span>Loading...</span>
      </div>
    </div>
  );
}
