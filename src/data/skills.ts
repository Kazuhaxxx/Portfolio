// ============================================================
// SKILLS DATA
// ============================================================

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming & Development",
    skills: ["Python", "JavaScript", "Node.js", "React", "HTML", "CSS"],
  },
  {
    id: "bi-data",
    label: "Business Intelligence & Data",
    skills: [
      "Power BI",
      "DAX",
      "Power Query",
      "Microsoft Excel",
      "Data Analytics",
      "Data Visualisation",
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Convolutional Neural Networks",
      "TensorFlow",
      "Image Classification",
      "Data Mining",
    ],
  },
  {
    id: "automation",
    label: "Automation",
    skills: [
      "Microsoft Power Automate",
      "Playwright",
      "Workflow Automation",
      "Process Optimisation",
    ],
  },
  {
    id: "cloud-db",
    label: "Cloud & Database",
    skills: [
      "Firebase",
      "Firestore",
      "Azure AD B2C",
      "Google Cloud Run",
      "Git",
      "GitHub",
    ],
  },
];
