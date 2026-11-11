"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export function Projects() {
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
            description="Selected projects demonstrating applied skills across AI, data analytics, automation, and software development."
            id="projects-heading"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects
            .filter((p) => p.featured)
            .map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.08,
                }}
                className="group bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200 flex flex-col"
                aria-label={`Project: ${project.title}`}
              >
                {/* Technical schematic preview */}
                <ProjectVisual slug={project.slug} compact />

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-neutral-500 mt-0.5">{project.tagline}</p>
                    </div>
                    <Badge variant="accent">{project.category.split("/")[0].trim()}</Badge>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="text-xs text-neutral-500 dark:text-neutral-600 px-1 py-0.5">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex items-center gap-1.5 text-sm text-cyan-700 dark:text-cyan-400 hover:text-cyan-800 dark:hover:text-cyan-300 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                      aria-label={`View details for ${project.title}`}
                    >
                      View Details
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <div className="flex items-center gap-2 ml-auto">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                          aria-label={`${project.title} GitHub repository (opens in new tab)`}
                        >
                          <GitHubIcon size={15} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                          aria-label={`${project.title} live demo (opens in new tab)`}
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
        </div>
      </div>
    </section>
  );
}
