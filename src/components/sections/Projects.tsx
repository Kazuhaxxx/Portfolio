"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  projects,
  type Project,
  type ProjectFilterCategory,
} from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { PowerBiShowcase } from "@/components/ui/PowerBiShowcase";
import {
  ExternalLink,
  ArrowRight,
  BarChart3,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProjectFilterCategory;

function BiShowcaseCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.06,
      }}
      className="group bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200 p-6 sm:p-8"
      aria-label={`Business Intelligence Showcase: ${project.title}`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <Badge variant="accent" className="gap-1.5">
              <BarChart3 size={12} aria-hidden="true" />
              Business Intelligence Showcase
            </Badge>
            {project.dashboardPages && (
              <span className="text-xs text-neutral-500">
                {project.dashboardPages.length} Interactive Report Pages
              </span>
            )}
          </div>
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* KPI summary strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-2.5 flex-shrink-0">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60"
              >
                <div className="text-[11px] text-neutral-500">{metric.label}</div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wide interactive dashboard preview */}
      {project.dashboardPages && project.dashboardPages.length > 0 && (
        <div className="mb-6">
          <PowerBiShowcase
            pages={project.dashboardPages}
            projectTitle={project.title}
            compact
          />
        </div>
      )}

      {/* Business Questions & Verified Insights */}
      {(project.businessQuestions || project.insights) && (
        <div className="grid md:grid-cols-2 gap-5 pt-5 border-t border-neutral-100 dark:border-neutral-800/80 mb-6">
          {project.businessQuestions && (
            <div>
              <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <HelpCircle
                  size={13}
                  className="text-cyan-600 dark:text-cyan-400"
                  aria-hidden="true"
                />
                Business Questions Addressed
              </h4>
              <ul className="space-y-1.5">
                {project.businessQuestions.slice(0, 3).map((q, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex items-start gap-2"
                  >
                    <span
                      className="mt-2 w-1 h-1 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.insights && (
            <div>
              <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Lightbulb
                  size={13}
                  className="text-cyan-600 dark:text-cyan-400"
                  aria-hidden="true"
                />
                Key Dashboard Insights
              </h4>
              <ul className="space-y-1.5">
                {project.insights.slice(0, 3).map((insight, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex items-start gap-2"
                  >
                    <span
                      className="mt-2 w-1 h-1 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Tech tags & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-white dark:text-neutral-950 bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-700 dark:hover:bg-cyan-400 px-3.5 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              aria-label={`View ${project.title} GitHub repository (opens in new tab)`}
            >
              <GitHubIcon size={15} />
              View GitHub Repository
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-cyan-700 dark:text-cyan-400 hover:text-cyan-800 dark:hover:text-cyan-300 font-medium px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-cyan-600/40 dark:hover:border-cyan-500/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            aria-label={`View BI case study details for ${project.title}`}
          >
            View Case Study
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function StandardFeaturedCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.06,
      }}
      className="group bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200 grid lg:grid-cols-[380px_1fr]"
      aria-label={`Project: ${project.title}`}
    >
      {/* Technical architecture / pipeline preview */}
      <ProjectVisual slug={project.slug} fillHeight />

      {/* Content */}
      <div className="p-6 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">{project.tagline}</p>
          </div>
          <Badge variant="accent" className="flex-shrink-0">
            {project.category.split("/")[0].trim()}
          </Badge>
        </div>

        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Verified engineering / model metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="px-2.5 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50"
              >
                <div className="text-[11px] text-neutral-500 truncate">
                  {metric.label}
                </div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {project.technologies.slice(0, 7).map((tech) => (
            <span
              key={tech}
              className="text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 7 && (
            <span className="text-xs text-neutral-500 dark:text-neutral-600 px-1 py-0.5">
              +{project.technologies.length - 7}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-cyan-700 dark:text-cyan-400 hover:text-cyan-800 dark:hover:text-cyan-300 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
            aria-label={`View details for ${project.title}`}
          >
            View Details
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                aria-label={`${project.title} GitHub repository (opens in new tab)`}
              >
                <GitHubIcon size={14} />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md bg-cyan-600 dark:bg-cyan-500 text-white dark:text-neutral-950 hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                aria-label={`${project.title} live demo (opens in new tab)`}
              >
                <ExternalLink size={13} aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");

  const featuredProjects = projects.filter((p) => p.featured);
  const categories: FilterOption[] = [
    "All",
    ...Array.from(new Set(featuredProjects.map((p) => p.filterCategory))),
  ];

  const visibleProjects =
    activeCategory === "All"
      ? featuredProjects
      : featuredProjects.filter((p) => p.filterCategory === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-neutral-100/70 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-800"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            label="Projects"
            title="Featured Work"
            description="Selected projects demonstrating applied engineering across AI applications, business intelligence, and machine learning."
            id="projects-heading"
          />

          {/* Category filter tabs */}
          <div
            className="flex flex-wrap items-center gap-2 mb-8"
            role="tablist"
            aria-label="Filter featured projects by category"
          >
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? featuredProjects.length
                  : featuredProjects.filter((p) => p.filterCategory === cat)
                      .length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500",
                    isActive
                      ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-600/30 dark:border-cyan-500/40"
                      : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-200 hover:border-neutral-300 dark:hover:border-neutral-700"
                  )}
                >
                  <span>{cat}</span>
                  <span
                    className={cn(
                      "text-[11px] font-mono px-1.5 py-0.5 rounded",
                      isActive
                        ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="space-y-6">
          {visibleProjects.map((project, i) =>
            project.showcaseType === "bi-dashboard" ? (
              <BiShowcaseCard key={project.id} project={project} index={i} />
            ) : (
              <StandardFeaturedCard key={project.id} project={project} index={i} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
