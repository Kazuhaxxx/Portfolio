import type { Metadata } from "next";
import "./globals.css";
import { personal } from "@/data/personal";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const baseUrl = "https://kazuhaxxx.github.io/Portfolio";
const displayName = personal.name.split(" ").slice(0, 2).join(" ");
const pageTitle = `${displayName} – Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: pageTitle,
    template: `%s – ${displayName}`,
  },
  description: `Portfolio of ${personal.name} — Intelligent Systems Engineering graduate specialising in AI, Machine Learning, Data Analytics, Workflow Automation, and Cloud Application Development. Based in ${personal.location}.`,
  keywords: [
    personal.name,
    displayName,
    "Intelligent Systems Engineering",
    "AI",
    "Machine Learning",
    "Data Analytics",
    "Power BI",
    "Workflow Automation",
    "Software Engineer",
    "UiTM",
    "Malaysia",
    "Portfolio",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    title: pageTitle,
    description: `Portfolio of ${personal.name} — specialising in AI, Data Analytics, Automation, and Software Development.`,
    siteName: pageTitle,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: `Portfolio of ${personal.name} — specialising in AI, Data Analytics, Automation, and Software Development.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.titleSub,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Shah Alam",
    addressRegion: "Selangor",
    addressCountry: "Malaysia",
  },
  sameAs: [personal.linkedin, personal.github],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universiti Teknologi MARA (UiTM)",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
