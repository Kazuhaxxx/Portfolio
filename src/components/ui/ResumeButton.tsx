"use client";

import { useState, useEffect } from "react";
import { Download, FileText, X, Mail, Loader2 } from "lucide-react";
import { personal } from "@/data/personal";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

interface ResumeButtonProps {
  className?: string;
}

export function ResumeButton({ className }: ResumeButtonProps) {
  const [checking, setChecking] = useState(false);
  const [showPlaceholderModal, setShowPlaceholderModal] = useState(false);

  useEffect(() => {
    if (!showPlaceholderModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowPlaceholderModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showPlaceholderModal]);

  const resumeHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${personal.resumePath}`;

  const handleResumeClick = async () => {
    setChecking(true);
    try {
      const res = await fetch(resumeHref, { method: "HEAD" });
      if (res.ok) {
        const link = document.createElement("a");
        link.href = resumeHref;
        link.download = "Muhamad_Khairi_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setShowPlaceholderModal(true);
      }
    } catch {
      setShowPlaceholderModal(true);
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleResumeClick}
        disabled={checking}
        aria-label="Download resume PDF"
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950 text-base px-6 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:border-cyan-600 dark:hover:border-cyan-500 hover:text-cyan-700 dark:hover:text-cyan-400 hover:bg-cyan-500/5 disabled:opacity-60",
          className
        )}
      >
        {checking ? (
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
        ) : (
          <Download size={16} aria-hidden="true" />
        )}
        Download Resume
      </button>

      {showPlaceholderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setShowPlaceholderModal(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                  <FileText size={18} aria-hidden="true" />
                </div>
                <h2
                  id="resume-modal-title"
                  className="text-base font-semibold text-neutral-900 dark:text-neutral-100"
                >
                  Resume PDF Pending Upload
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowPlaceholderModal(false)}
                className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                aria-label="Close dialog"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              The downloadable resume file has not been placed in{" "}
              <code className="text-xs font-mono bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-neutral-800 dark:text-neutral-200">
                /public/resume.pdf
              </code>{" "}
              yet. Once added, this button will automatically download the PDF.
            </p>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
              In the meantime, you can review my experience on LinkedIn or request my latest CV directly via email.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg bg-cyan-600 dark:bg-cyan-500 text-white dark:text-neutral-950 hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors"
              >
                <LinkedInIcon size={14} />
                View LinkedIn
              </a>
              <a
                href={`mailto:${personal.email}?subject=Resume%20Request`}
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:border-cyan-600 dark:hover:border-cyan-500 transition-colors"
              >
                <Mail size={14} aria-hidden="true" />
                Request via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
