"use client";

import { motion } from "framer-motion";
import { education } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GraduationCap, Award, Calendar } from "lucide-react";

export function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-white dark:bg-neutral-950"
      aria-labelledby="education-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            label="Education"
            title="Academic Background"
            id="education-heading"
          />
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-6 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 hidden md:block"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.1,
                }}
                className="md:pl-16 relative"
                aria-label={`${edu.degree} at ${edu.institution}`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-1.5 w-4 h-4 rounded-full bg-white dark:bg-neutral-900 border-2 border-cyan-600 dark:border-cyan-500 hidden md:block"
                  aria-hidden="true"
                />

                <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-600/20 dark:border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                      <GraduationCap size={18} className="text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 leading-snug">
                            {edu.degree}
                          </h3>
                          <p className="text-sm text-cyan-700 dark:text-cyan-400 font-medium mt-1">
                            {edu.institution}
                          </p>
                          <p className="text-xs text-neutral-500 mt-0.5">{edu.campus}</p>
                        </div>
                        <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                          <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                            <Calendar size={12} aria-hidden="true" />
                            {edu.period}
                          </span>
                          <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                            CGPA: {edu.cgpa}
                          </span>
                        </div>
                      </div>

                      {edu.specialisation && (
                        <p className="text-xs text-neutral-500 mt-2">
                          Specialisation:{" "}
                          <span className="text-neutral-800 dark:text-neutral-300 font-medium">
                            {edu.specialisation}
                          </span>
                        </p>
                      )}

                      {edu.achievements && edu.achievements.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {edu.achievements.map((achievement) => (
                            <span
                              key={achievement}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/25 px-3 py-1 rounded"
                            >
                              <Award size={11} aria-hidden="true" />
                              {achievement}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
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
