"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { DashboardPage } from "@/data/projects";
import { cn } from "@/lib/utils";

interface PowerBiShowcaseProps {
  pages: DashboardPage[];
  projectTitle: string;
  compact?: boolean;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function PowerBiShowcase({
  pages,
  projectTitle,
  compact = false,
}: PowerBiShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = pages.length;
  const activePage = pages[activeIndex] ?? pages[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, handlePrev, handleNext]);

  if (!activePage) return null;

  return (
    <div className="w-full">
      {/* Page switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Power BI dashboard pages"
        >
          {pages.map((page, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500",
                  isActive
                    ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-600/30 dark:border-cyan-500/40"
                    : "bg-neutral-50 dark:bg-neutral-800/70 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700/70 hover:text-neutral-900 dark:hover:text-neutral-200 hover:border-neutral-300 dark:hover:border-neutral-600"
                )}
              >
                {page.title}
              </button>
            );
          })}
        </div>

        {/* Prev / Next + counter */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono text-neutral-500 mr-1">
            {activeIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous dashboard page"
            className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next dashboard page"
            className="p-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main dashboard screenshot preview (un-cropped original aspect ratio) */}
      <div className="relative group rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          aria-label={`Expand ${activePage.title} dashboard screenshot`}
        >
          <Image
            src={`${basePath}${activePage.image}`}
            alt={`${projectTitle} — ${activePage.title} Power BI report view`}
            width={activePage.width}
            height={activePage.height}
            loading={compact ? "lazy" : "eager"}
            className="w-full h-auto block object-contain"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-neutral-950/80 text-neutral-100 border border-neutral-700/80 backdrop-blur-sm opacity-90 group-hover:opacity-100 group-hover:border-cyan-500/60 transition-all">
            <Maximize2 size={12} aria-hidden="true" />
            Click to enlarge
          </span>
        </button>
      </div>

      {/* Active page caption */}
      <p className="mt-2.5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
        <span className="font-medium text-neutral-800 dark:text-neutral-200">
          {activePage.title}:
        </span>{" "}
        {activePage.summary}
      </p>

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${activePage.title} full preview`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-neutral-200 dark:border-neutral-800">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                  {projectTitle} — {activePage.title}
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  Page {activeIndex + 1} of {total} · Use arrow keys to switch pages
                </p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous dashboard page"
                  className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next dashboard page"
                  className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close full preview"
                  className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Full image */}
            <div className="bg-neutral-100 dark:bg-neutral-950 p-2 sm:p-4 max-h-[78vh] overflow-auto flex items-center justify-center">
              <Image
                src={`${basePath}${activePage.image}`}
                alt={`${projectTitle} — ${activePage.title} enlarged Power BI view`}
                width={activePage.width}
                height={activePage.height}
                className="w-full max-w-full h-auto max-h-[72vh] object-contain rounded"
              />
            </div>

            {/* Page selector footer */}
            <div className="px-4 sm:px-5 py-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                {activePage.summary}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {pages.map((page, index) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "px-2 py-1 text-xs rounded border transition-colors cursor-pointer",
                      index === activeIndex
                        ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-600/30 dark:border-cyan-500/40 font-medium"
                        : "text-neutral-500 border-neutral-200 dark:border-neutral-700 hover:text-neutral-900 dark:hover:text-neutral-200"
                    )}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
