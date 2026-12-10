// ============================================================
// EXPERIENCE DATA
// ============================================================

export interface ExperienceItem {
  id: string;
  company: string;
  companyShort: string;
  role: string;
  department?: string;
  period: string;
  type: "attachment" | "internship" | "leadership" | "programme";
  location: string;
  summary: string;
  highlights: {
    area: string;
    points: string[];
  }[];
  technologies: string[];
  detailHref?: string;
  detailLabel?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "k-youth",
    company: "UiTM K-Youth Nurture Programme",
    companyShort: "UiTM K-Youth",
    role: "Professional Development Programme Participant",
    department: "Nurture Programme",
    period: "November 2026 – December 2026",
    type: "programme",
    location: "Malaysia",
    summary:
      "Participated in a structured professional development programme focused on business problem solving, analytical thinking, and workplace readiness. Applied data analytics and business research to real-world scenarios, developed reports and presentations, and strengthened professional communication, critical thinking, and problem-solving skills.",
    highlights: [
      {
        area: "Programme Focus",
        points: [
          "Applied business research and data analytics to practical case scenarios.",
          "Developed professional reports and presentations for business audiences.",
          "Strengthened communication, critical thinking, and problem-solving skills.",
        ],
      },
    ],
    technologies: [
      "Business Research",
      "Data Analytics",
      "Business Writing",
      "Presentation Skills",
      "Critical Thinking",
    ],
    detailHref: "/experience/k-youth/",
    detailLabel: "View K-Youth Portfolio",
  },
  {
    id: "celcomdigi",
    company: "CelcomDigi Berhad",
    companyShort: "CelcomDigi",
    role: "Systems & Solutions Customer Management Intern",
    department: "Enterprise Business – Operation & Service Excellence",
    period: "March 2026 – August 2026",
    type: "internship",
    location: "Malaysia",
    summary:
      "Contributed to business intelligence, ETL data processing, workflow automation, and cloud application development within CelcomDigi's Enterprise Business division. Built reporting dashboards, automated operational workflows, and supported delivery of a cloud-based customer contract platform.",
    highlights: [
      {
        area: "Business Intelligence & ETL Data Processing",
        points: [
          "Consolidated Excel-based reporting from multiple operational teams into a centralised Power BI dashboard, enabling consistent tracking of targets, actual performance, and operational KPIs.",
          "Performed ETL-oriented data processing using Power Query and Power BI, including extracting, transforming, combining, and preparing multi-team Excel datasets for centralised reporting and performance analysis.",
          "Supported ongoing dashboard maintenance, troubleshooting, and improvement.",
        ],
      },
      {
        area: "Workflow & Browser Automation",
        points: [
          "Developed workflow and data-processing automations using Microsoft Power Automate and Power Query, including automated email notifications, Excel processing, query refreshes, and dashboard updates.",
          "Developed browser automation solutions using Node.js and Microsoft Playwright to automate data extraction and processing.",
        ],
      },
      {
        area: "Cloud-Based Web Application & CI/CD",
        points: [
          "Developed a web-based platform with Firebase Authentication, Azure AD B2C, Google Firestore, and Google Cloud Run for centralised access to customer contract information.",
          "Configured a CI/CD deployment workflow using GitHub and Google Cloud Run, enabling application updates to be automatically built and deployed when changes were pushed to the source repository.",
          "Supported user acceptance testing and contributed to application improvements.",
        ],
      },
    ],
    technologies: [
      "Power BI",
      "DAX",
      "Power Query",
      "Microsoft Excel",
      "Power Automate",
      "Node.js",
      "Playwright",
      "Firebase",
      "Azure AD B2C",
      "Firestore",
      "Google Cloud Run",
      "CI/CD",
      "GitHub",
      "JavaScript",
    ],
  },
  {
    id: "sharp",
    company: "Sharp Electronics (M) Sdn. Bhd.",
    companyShort: "Sharp Electronics",
    role: "IT Desk Support Intern",
    department: "MIS / IT Support",
    period: "September 2023 – March 2024",
    type: "internship",
    location: "Malaysia",
    summary:
      "Provided nationwide IT helpdesk support and infrastructure assistance across multiple branches in a multinational manufacturing environment, supporting end users, email migration, and Microsoft Office 365 administration.",
    highlights: [
      {
        area: "IT Helpdesk & Infrastructure Support",
        points: [
          "Provided IT helpdesk support for hardware, software, and network issues across multiple branches nationwide.",
          "Managed Microsoft Office 365 administration, updating user departments, and troubleshooting Outlook issues.",
          "Assisted in the migration from Microsoft Exchange to SmarterMail, including preparing technical documentation and setup guides.",
          "Assisted with IT infrastructure tasks and general end-user support.",
        ],
      },
    ],
    technologies: [
      "Microsoft Office 365",
      "Microsoft Exchange",
      "SmarterMail",
      "Outlook",
      "Windows",
      "Networking",
    ],
  },
  {
    id: "sulam",
    company: "Service Learning Malaysia–University for Society (SULAM)",
    companyShort: "SULAM (UiTM)",
    role: "Group Leader",
    department: "UiTM Community Service I",
    period: "June 2022",
    type: "leadership",
    location: "Malaysia",
    summary:
      "Led a student team for a university community outreach initiative teaching web creation fundamentals to secondary school students.",
    highlights: [
      {
        area: "Community Leadership & Technical Facilitation",
        points: [
          "Led a team of UiTM Community Service I students and conducted an online workshop titled \"Explore G-Sites\", guiding Form 4 and Form 5 students to design and build websites using Google Sites.",
        ],
      },
    ],
    technologies: ["Google Sites", "Workshop Facilitation", "Team Leadership"],
  },
];
