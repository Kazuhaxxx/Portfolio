"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Database,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Film,
  Presentation,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  dataPortfolio,
  videoPortfolio,
  visualPortfolio,
  writtenPortfolio,
  type KYouthPortfolioItem,
} from "@/data/k-youth";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function assetUrl(path: string) {
  return `${basePath}${path}`;
}

function PortfolioCard({
  item,
  index,
  onOpen,
}: {
  item: KYouthPortfolioItem;
  index: number;
  onOpen: (item: KYouthPortfolioItem) => void;
}) {
  const isInteractive = Boolean(item.fileUrl) && item.mediaType !== "placeholder";

  const ThumbnailIcon =
    item.mediaType === "video"
      ? Film
      : item.thumbnailLabel.includes("DATA")
        ? FileSpreadsheet
        : FileText;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.06,
      }}
      className="flex flex-col justify-between bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 sm:p-6"
    >
      <div>
        <div className="aspect-[16/10] rounded-lg bg-neutral-100 dark:bg-neutral-800 overflow-hidden flex items-center justify-center text-center mb-5">
          {item.mediaType === "pdf" && item.fileUrl ? (
            <iframe
              src={`${assetUrl(item.fileUrl)}#toolbar=0&navpanes=0&scrollbar=0&page=1`}
              title={`${item.title} preview`}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              className="w-full h-full pointer-events-none border-0 bg-white"
            />
          ) : item.mediaType === "video" && item.fileUrl ? (
            <video
              src={assetUrl(item.fileUrl)}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
              aria-label={`${item.title} video preview`}
              className="w-full h-full object-cover bg-black"
            >
              Your browser does not support embedded video playback.
            </video>
          ) : (
            <>
              <ThumbnailIcon
                size={30}
                strokeWidth={1.5}
                className="text-cyan-700 dark:text-cyan-400"
                aria-hidden="true"
              />
              <span className="mt-3 text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                {item.thumbnailLabel}
              </span>
            </>
          )}
        </div>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          {item.title}
        </h3>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {item.description}
        </p>

        {item.toolsUsed && (
          <p className="mt-4 text-xs text-neutral-500">
            <strong className="font-semibold text-neutral-700 dark:text-neutral-300">
              Tools:
            </strong>{" "}
            {item.toolsUsed}
          </p>
        )}
        {item.keyInsight && (
          <p className="mt-1 text-xs text-neutral-500">
            <strong className="font-semibold text-neutral-700 dark:text-neutral-300">
              Key insight:
            </strong>{" "}
            {item.keyInsight}
          </p>
        )}
      </div>

      <div className="mt-6">
        {isInteractive ? (
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-600 dark:bg-cyan-500 text-white dark:text-neutral-950 px-4 py-2.5 text-sm font-medium hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            {item.mediaType === "video" ? (
              <Film size={15} aria-hidden="true" />
            ) : item.mediaType === "excel" ? (
              <FileSpreadsheet size={15} aria-hidden="true" />
            ) : (
              <FileText size={15} aria-hidden="true" />
            )}
            {item.buttonLabel}
          </button>
        ) : (
          <div
            aria-disabled="true"
            className="w-full rounded-lg bg-neutral-100 dark:bg-neutral-800 px-4 py-2.5 text-center text-sm font-medium text-neutral-500"
          >
            {item.buttonLabel}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function PortfolioSection({
  id,
  label,
  title,
  description,
  items,
  icon,
  onOpen,
}: {
  id: string;
  label: string;
  title: string;
  description: string;
  items: KYouthPortfolioItem[];
  icon: React.ReactNode;
  onOpen: (item: KYouthPortfolioItem) => void;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <div className="flex items-start gap-3">
        <span className="mt-1 text-cyan-700 dark:text-cyan-400">{icon}</span>
        <SectionHeader
          label={label}
          title={title}
          description={description}
          id={`${id}-heading`}
        />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, index) => (
          <PortfolioCard
            key={item.id}
            item={item}
            index={index}
            onOpen={onOpen}
          />
        ))}
      </div>
    </section>
  );
}

function PreviewModal({
  item,
  onClose,
}: {
  item: KYouthPortfolioItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [item, onClose]);

  if (!item?.fileUrl) return null;

  const url = assetUrl(item.fileUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col rounded-xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              K-Youth Portfolio
            </p>
            <h2 className="truncate text-lg font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {item.title}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={url}
              download={item.fileName || true}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 dark:bg-cyan-500 text-white dark:text-neutral-950 px-3 py-2 text-xs font-medium hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <Download size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 px-3 py-2 text-xs font-medium hover:border-cyan-600 dark:hover:border-cyan-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              aria-label={`Open ${item.title} in a new tab`}
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Open Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6">
          {item.mediaType === "pdf" ? (
            <iframe
              src={url}
              title={item.title}
              className="h-[72vh] w-full rounded-lg bg-white"
            />
          ) : item.mediaType === "video" ? (
            <div className="flex items-center justify-center rounded-lg bg-neutral-950 p-3">
              <video
                src={url}
                controls
                className="max-h-[72vh] w-full max-w-4xl bg-black"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>
          ) : (
            <div className="flex min-h-[72vh] flex-col items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 p-8 text-center">
              {item.mediaType === "excel" ? (
                <FileSpreadsheet
                  size={48}
                  strokeWidth={1.5}
                  className="text-cyan-700 dark:text-cyan-400"
                  aria-hidden="true"
                />
              ) : (
                <FileText
                  size={48}
                  strokeWidth={1.5}
                  className="text-cyan-700 dark:text-cyan-400"
                  aria-hidden="true"
                />
              )}
              <h3 className="mt-5 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-sm text-neutral-600 dark:text-neutral-400">
                This file is available for download or opening in a new tab.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function KYouthPortfolio() {
  const [previewItem, setPreviewItem] = useState<KYouthPortfolioItem | null>(
    null
  );

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-24 pb-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded mb-10"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Professional Background
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-16"
          >
            <p className="text-xs font-semibold tracking-widest text-cyan-700 dark:text-cyan-400 uppercase mb-3">
              UiTM K-Youth Nurture Programme
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
              K-Youth Programme Portfolio
            </h1>
            <p className="mt-4 max-w-3xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
              A curated overview of written work, visual deliverables, video
              presentation, and analytical exercises completed throughout the
              programme. Available items can be previewed or downloaded directly.
            </p>
          </motion.header>

          <div className="space-y-20">
            <PortfolioSection
              id="written-portfolio"
              label="01 · Written Portfolio"
              title="Written Portfolio"
              description="Written work demonstrating professional communication, research, analysis, and business writing."
              items={writtenPortfolio}
              icon={<FileText size={18} aria-hidden="true" />}
              onOpen={setPreviewItem}
            />

            <PortfolioSection
              id="visual-portfolio"
              label="02 · Visual Portfolio"
              title="Visual Portfolio"
              description="Presentation slides, brochures, and visual records that synthesize information into clear narratives."
              items={visualPortfolio}
              icon={<Presentation size={18} aria-hidden="true" />}
              onOpen={setPreviewItem}
            />

            <PortfolioSection
              id="ihh-video"
              label="03 · IHH Healthcare Video"
              title="IHH Healthcare Video"
              description="A recorded presentation that communicates IHH Healthcare research and sustainability findings in a concise, engaging format."
              items={videoPortfolio}
              icon={<Film size={18} aria-hidden="true" />}
              onOpen={setPreviewItem}
            />

            <PortfolioSection
              id="data-portfolio"
              label="04 · Data Portfolio"
              title="Data Portfolio"
              description="Analytical exercises that transform data into structured findings and practical business recommendations."
              items={dataPortfolio}
              icon={<Database size={18} aria-hidden="true" />}
              onOpen={setPreviewItem}
            />
          </div>

        </div>
      </main>
      <Footer />
      <PreviewModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
}
