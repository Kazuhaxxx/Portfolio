"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { personal } from "@/data/personal";
import { Button } from "@/components/ui/Button";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Hero() {
  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const fadeProps = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden bg-neutral-50 dark:bg-neutral-950"
      aria-label="Introduction"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      {/* Subtle radial gradient */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] opacity-[0.06]"
        style={{
          background: "radial-gradient(ellipse, #06b6d4 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-16 sm:py-20 w-full">
        {/* Location */}
        <motion.div
          className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-500 mb-6"
          {...fadeProps(0)}
        >
          <MapPin size={14} className="text-cyan-600 dark:text-cyan-500" aria-hidden="true" />
          <span>{personal.location}</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight leading-[1.1] mb-6"
          {...fadeProps(0.08)}
        >
          {personal.name.split(" ").slice(0, 2).join(" ")}
          <br />
          <span className="text-neutral-500 dark:text-neutral-400 font-normal">
            {personal.name.split(" ").slice(2).join(" ")}
          </span>
        </motion.h1>

        {/* Headline */}
        <motion.p
          className="text-lg sm:text-xl text-neutral-800 dark:text-neutral-300 font-medium max-w-2xl mb-4 leading-snug"
          {...fadeProps(0.16)}
        >
          {personal.headline}
        </motion.p>

        {/* Intro */}
        <motion.p
          className="text-neutral-600 dark:text-neutral-400 max-w-xl mb-9 leading-relaxed"
          {...fadeProps(0.24)}
        >
          {personal.intro}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="flex flex-wrap gap-3 mb-10" {...fadeProps(0.32)}>
          <Button size="lg" onClick={handleScrollToProjects}>
            View My Projects
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <ResumeButton />
        </motion.div>

        {/* Social links */}
        <motion.div className="flex items-center gap-4" {...fadeProps(0.4)}>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
            aria-label="LinkedIn profile (opens in new tab)"
          >
            <LinkedInIcon size={16} />
            <span>LinkedIn</span>
          </a>
          <span className="text-neutral-300 dark:text-neutral-700" aria-hidden="true">·</span>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
            aria-label="GitHub profile (opens in new tab)"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-neutral-300 dark:to-neutral-700" />
      </motion.div>
    </section>
  );
}
