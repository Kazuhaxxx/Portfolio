import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Mail, MapPin } from "lucide-react";
import { personal } from "@/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-neutral-900 dark:text-neutral-100 font-semibold hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              {personal.nameShort}
              <span className="text-cyan-600 dark:text-cyan-400">.</span>
            </Link>
            <p className="text-neutral-600 dark:text-neutral-500 text-sm mt-1">
              {personal.titleSub}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
              aria-label="Send email"
            >
              <Mail size={15} aria-hidden="true" />
              <span>{personal.email}</span>
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
              aria-label="LinkedIn profile (opens in new tab)"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
              aria-label="GitHub profile (opens in new tab)"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
            <span className="flex items-center gap-2 text-sm text-neutral-500">
              <MapPin size={15} aria-hidden="true" />
              <span>{personal.location}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
