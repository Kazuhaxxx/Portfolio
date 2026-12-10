"use client";

import { motion } from "framer-motion";
import { experiences, type ExperienceItem } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight, Briefcase, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const experienceTypeLabel: Record<ExperienceItem["type"], string> = {
  attachment: "Industrial Attachment",
  internship: "Internship",
  leadership: "Community Leadership",
  programme: "Professional Programme",
};

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-white dark:bg-neutral-950"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            label="Experience"
            title="Professional Background"
            description="Industry experience gained through industrial attachment and internship programmes."
            id="experience-heading"
          />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 hidden md:block"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.1,
                }}
                className="md:pl-16 relative"
                aria-label={`${exp.role} at ${exp.company}`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-1.5 w-4 h-4 rounded-full bg-white dark:bg-neutral-900 border-2 border-cyan-600 dark:border-cyan-500 hidden md:block"
                  aria-hidden="true"
                />

                <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-cyan-700 dark:text-cyan-400 font-medium mt-0.5">
                        {exp.role}
                      </p>
                      {exp.department && (
                        <p className="text-xs text-neutral-500 mt-0.5">{exp.department}</p>
                      )}
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
                      <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                        <Calendar size={12} aria-hidden="true" />
                        {exp.period}
                      </span>
                      <Badge variant="accent">
                        {experienceTypeLabel[exp.type]}
                      </Badge>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                    {exp.summary}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-5">
                    {exp.highlights.map((h) => (
                      <div key={h.area}>
                        <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-300 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                          <Briefcase size={11} className="text-cyan-600 dark:text-cyan-500" aria-hidden="true" />
                          {h.area}
                        </h4>
                        <ul className="space-y-1.5 ml-4">
                          {h.points.map((point, j) => (
                            <li
                              key={j}
                              className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex items-start gap-2"
                            >
                              <span
                                className="mt-2 w-1 h-1 rounded-full bg-neutral-400 dark:bg-neutral-600 flex-shrink-0"
                                aria-hidden="true"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="mt-5 pt-5 border-t border-neutral-200 dark:border-neutral-800">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs text-neutral-600 dark:text-neutral-400 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-2 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {exp.detailHref && (
                      <div className="mt-5">
                        <Button
                          href={`${basePath}${exp.detailHref}`}
                          variant="outline"
                          size="sm"
                          aria-label={exp.detailLabel || "View programme portfolio"}
                        >
                          {exp.detailLabel || "View Programme Portfolio"}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
