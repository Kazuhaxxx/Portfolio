// ============================================================
// EDUCATION DATA
// ============================================================

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  campus: string;
  period: string;
  cgpa: string;
  specialisation?: string;
  achievements?: string[];
}

export const education: EducationItem[] = [
  {
    id: "uitm-degree",
    degree: "Bachelor of Information Systems (Hons.) Intelligent Systems Engineering",
    institution: "Universiti Teknologi MARA (UiTM)",
    campus: "Shah Alam, Selangor",
    period: "March 2024 – August 2026",
    cgpa: "3.85",
    achievements: ["Anugerah Naib Canselor (ANC)"],
  },
  {
    id: "uitm-diploma",
    degree: "Diploma in Computer Science",
    institution: "Universiti Teknologi MARA (UiTM)",
    campus: "Segamat, Johor",
    period: "October 2021 – March 2024",
    cgpa: "3.93",
    achievements: ["Anugerah Naib Canselor (ANC)"],
  },
];
