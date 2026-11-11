"use client";

import { motion } from "framer-motion";
import { personal } from "@/data/personal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Analytics",
  "Workflow Automation",
  "Software Development",
  "Intelligent Systems",
];

export function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-neutral-950"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeader
              label="About"
              title="Background & Approach"
              id="about-heading"
            />

            <div className="space-y-5 text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {personal.about.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="space-y-6"
          >
            {/* Areas of interest */}
            <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
              <h3 className="text-xs font-semibold text-neutral-800 dark:text-neutral-300 mb-4 uppercase tracking-widest">
                Areas of Interest
              </h3>
              <ul className="space-y-2.5">
                {interests.map((interest) => (
                  <li key={interest} className="flex items-center gap-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0" aria-hidden="true" />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Target roles */}
            <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
              <h3 className="text-xs font-semibold text-neutral-800 dark:text-neutral-300 mb-4 uppercase tracking-widest">
                Open to Opportunities In
              </h3>
              <ul className="space-y-2.5">
                {[
                  "AI / Machine Learning",
                  "Data Analytics & BI",
                  "Software Engineering",
                  "Intelligent Systems Engineering",
                  "Workflow Automation",
                  "Cloud Application Development",
                ].map((role) => (
                  <li key={role} className="flex items-center gap-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-500 flex-shrink-0" aria-hidden="true" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
