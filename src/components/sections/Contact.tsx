"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal } from "@/data/personal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Mail, MapPin, ArrowRight, Copy, Check } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const isPlaceholderEmail = personal.email === "your.email@example.com";

  const contactItems = [
    {
      icon: <Mail size={18} aria-hidden="true" />,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      note: isPlaceholderEmail
        ? "Placeholder email — configure in src/data/personal.ts"
        : undefined,
      isEmail: true,
    },
    {
      icon: <LinkedInIcon size={18} />,
      label: "LinkedIn",
      value: "muhamad-khairi-089477272",
      href: personal.linkedin,
      external: true,
    },
    {
      icon: <GitHubIcon size={18} />,
      label: "GitHub",
      value: "Kazuhaxxx",
      href: personal.github,
      external: true,
    },
    {
      icon: <MapPin size={18} aria-hidden="true" />,
      label: "Location",
      value: personal.location,
      href: undefined,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-neutral-100/70 dark:bg-neutral-900/40 border-t border-neutral-200 dark:border-neutral-800"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <SectionHeader
              label="Contact"
              title="Get in Touch"
              description="Whether you are a recruiter, hiring manager, or fellow technologist — I am open to thoughtful conversations about entry-level roles and technical collaborations."
              align="center"
              id="contact-heading"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
            className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 sm:p-8"
          >
            <div className="space-y-5">
              {contactItems.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center flex-shrink-0 text-neutral-600 dark:text-neutral-400">
                      {item.icon}
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-xs text-neutral-500 uppercase tracking-widest font-medium">
                        {item.label}
                      </p>
                      {item.href ? (
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            className="text-sm text-neutral-800 dark:text-neutral-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded inline-flex items-center gap-1 group truncate"
                            aria-label={`${item.label}: ${item.value}${item.external ? " (opens in new tab)" : ""}`}
                          >
                            <span className="truncate">{item.value}</span>
                            {item.external && (
                              <ArrowRight
                                size={12}
                                className="opacity-0 group-hover:opacity-100 transition-opacity -rotate-45 flex-shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </a>
                          {item.isEmail && (
                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-cyan-700 dark:hover:text-cyan-400 px-2 py-1 rounded border border-neutral-200 dark:border-neutral-700 hover:border-cyan-600 dark:hover:border-cyan-500 transition-colors cursor-pointer flex-shrink-0"
                              aria-label="Copy email address"
                            >
                              {copied ? (
                                <>
                                  <Check size={12} className="text-green-600 dark:text-green-400" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={12} aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-neutral-800 dark:text-neutral-300">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.note && (
                    <p className="text-xs text-amber-700 dark:text-amber-500/90 text-left ml-14">
                      {item.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
