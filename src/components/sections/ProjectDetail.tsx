"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Layers,
  Database,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Badge } from "@/components/ui/Badge";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { PowerBiShowcase } from "@/components/ui/PowerBiShowcase";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const navPool = project.featured ? projects.filter((p) => p.featured) : projects;
  const currentIndex = navPool.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? navPool[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < navPool.length - 1
      ? navPool[currentIndex + 1]
      : null;

  const isBiShowcase =
    project.showcaseType === "bi-dashboard" &&
    project.dashboardPages &&
    project.dashboardPages.length > 0;

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-24 pb-24"
      >
        <div className="max-w-4xl mx-auto px-6">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to Projects
            </Link>
          </motion.div>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <Badge variant="accent" className="mb-4">
              {project.category}
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-3">
              {project.title}
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              {project.tagline}
            </p>

            {/* Links */}
            {(project.githubUrl || project.liveUrl) && (
              <div className="flex flex-wrap gap-3 mt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-white dark:text-neutral-950 bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-700 dark:hover:bg-cyan-400 px-4 py-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    aria-label="Open live demo (opens in new tab)"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      project.liveUrl
                        ? "inline-flex items-center gap-2 text-sm text-neutral-800 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                        : "inline-flex items-center gap-2 text-sm text-white dark:text-neutral-950 bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-700 dark:hover:bg-cyan-400 px-4 py-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    }
                    aria-label="View GitHub repository (opens in new tab)"
                  >
                    <GitHubIcon size={15} />
                    View GitHub Repository
                  </a>
                )}
              </div>
            )}
          </motion.header>

          {/* Visual preview: Power BI gallery or architecture schematic */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            className="mb-10"
          >
            {isBiShowcase && project.dashboardPages ? (
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 sm:p-6">
                <PowerBiShowcase
                  pages={project.dashboardPages}
                  projectTitle={project.title}
                />
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <ProjectVisual slug={project.slug} />
              </div>
            )}
          </motion.div>

          {/* Verified key metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
            >
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4"
                >
                  <div className="text-xs text-neutral-500">{metric.label}</div>
                  <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mt-1">
                    {metric.value}
                  </div>
                  {metric.note && (
                    <div className="text-[11px] text-neutral-500 mt-1 leading-snug">
                      {metric.note}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}

          {/* Body */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-10"
          >
            {/* Description */}
            <section aria-labelledby="desc-heading">
              <h2
                id="desc-heading"
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
              >
                Overview
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {project.description}
              </p>
              {project.datasetNote && (
                <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  <Database
                    size={16}
                    className="text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{project.datasetNote}</span>
                </div>
              )}
            </section>

            {/* Problem */}
            <section aria-labelledby="problem-heading">
              <h2
                id="problem-heading"
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
              >
                Problem Statement
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {project.problem}
              </p>
            </section>

            {/* Proposed Solution */}
            {project.solution && (
              <section aria-labelledby="solution-heading">
                <h2
                  id="solution-heading"
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
                >
                  Proposed Solution
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}

            {/* RAG Architecture Pipeline */}
            {project.architectureSteps && project.architectureSteps.length > 0 && (
              <section aria-labelledby="architecture-heading">
                <h2
                  id="architecture-heading"
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-2"
                >
                  <Layers size={14} aria-hidden="true" />
                  How the RAG Architecture Works
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.architectureSteps.map((step) => (
                    <div
                      key={step.stage}
                      className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-600/20 dark:border-cyan-500/20">
                          {step.stage}
                        </span>
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Business Questions (BI) */}
            {project.businessQuestions && project.businessQuestions.length > 0 && (
              <section aria-labelledby="questions-heading">
                <h2
                  id="questions-heading"
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-2"
                >
                  <HelpCircle size={14} aria-hidden="true" />
                  Business Questions Addressed
                </h2>
                <ul className="space-y-2">
                  {project.businessQuestions.map((question, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                        aria-hidden="true"
                      />
                      {question}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Dashboard Pages Breakdown (BI) */}
            {project.dashboardPages && project.dashboardPages.length > 0 && (
              <section aria-labelledby="pages-heading">
                <h2
                  id="pages-heading"
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
                >
                  Dashboard Pages Breakdown
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.dashboardPages.map((page) => (
                    <div
                      key={page.id}
                      className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5"
                    >
                      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                        {page.title}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3">
                        {page.summary}
                      </p>
                      <ul className="space-y-1.5">
                        {page.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed"
                          >
                            <span
                              className="mt-1.5 w-1 h-1 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Insights (BI) */}
            {project.insights && project.insights.length > 0 && (
              <section aria-labelledby="insights-heading">
                <h2
                  id="insights-heading"
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-2"
                >
                  <Lightbulb size={14} aria-hidden="true" />
                  Key Insights from the Dashboard
                </h2>
                <ul className="space-y-2">
                  {project.insights.map((insight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-cyan-600 dark:text-cyan-500 flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {insight}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Objectives */}
            <section aria-labelledby="objectives-heading">
              <h2
                id="objectives-heading"
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
              >
                Objectives
              </h2>
              <ul className="space-y-2">
                {project.objectives.map((obj, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-cyan-600 dark:text-cyan-500 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {obj}
                  </li>
                ))}
              </ul>
            </section>

            {/* Technologies */}
            <section aria-labelledby="tech-heading">
              <h2
                id="tech-heading"
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
              >
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-3 py-1.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Key features */}
            <section aria-labelledby="features-heading">
              <h2
                id="features-heading"
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
              >
                Key Features
              </h2>
              <ul className="space-y-2">
                {project.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {/* Key Implementation Details */}
            {project.implementationDetails &&
              project.implementationDetails.length > 0 && (
                <section aria-labelledby="impl-heading">
                  <h2
                    id="impl-heading"
                    className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
                  >
                    Key Implementation Details
                  </h2>
                  <ul className="space-y-2">
                    {project.implementationDetails.map((detail, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                          aria-hidden="true"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            {/* My contributions */}
            <section aria-labelledby="contributions-heading">
              <h2
                id="contributions-heading"
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
              >
                My Contributions &amp; Technical Work
              </h2>
              <ul className="space-y-2">
                {project.contributions.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            {/* Results (only when verified) */}
            {project.results && project.results.length > 0 && (
              <section aria-labelledby="results-heading">
                <h2
                  id="results-heading"
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3"
                >
                  Verified Results
                </h2>
                <ul className="space-y-2">
                  {project.results.map((r, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-green-600 dark:text-green-500 flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {r}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </motion.div>

          {/* Project navigation */}
          <nav
            aria-label="Project pagination"
            className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-4"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col items-start text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
              >
                <span className="text-xs text-neutral-500 flex items-center gap-1 mb-1">
                  <ArrowLeft size={12} aria-hidden="true" />
                  Previous Project
                </span>
                <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col items-end text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
              >
                <span className="text-xs text-neutral-500 flex items-center gap-1 mb-1">
                  Next Project
                  <ArrowRight size={12} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
