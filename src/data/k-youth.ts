export type KYouthMediaType =
  | "pdf"
  | "video"
  | "document"
  | "excel"
  | "placeholder";

export interface KYouthPortfolioItem {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  mediaType: KYouthMediaType;
  fileUrl?: string;
  fileName?: string;
  thumbnailLabel: string;
  toolsUsed?: string;
  keyInsight?: string;
}

export const writtenPortfolio: KYouthPortfolioItem[] = [
  {
    id: "sustainability-memo",
    title: "Sustainability Memo",
    description:
      "A concise memo recommending an early-detection awareness campaign based on IHH Healthcare's 2024 sustainability findings.",
    buttonLabel: "View Memo",
    mediaType: "pdf",
    fileUrl: "/k-youth/s1-ihh-sustainability-memo.pdf",
    fileName: "S1_memo_Muhamad Khairi Bin Mohd Sayuti.pdf",
    thumbnailLabel: "MEMO · PDF",
  },
  {
    id: "company-primer",
    title: "Company Primer",
    description:
      "A structured onboarding primer introducing IHH Healthcare's business, brands, strategy, performance, people, and sustainability commitments.",
    buttonLabel: "View Company Primer",
    mediaType: "pdf",
    fileUrl: "/k-youth/s1-ihh-company-primer.pdf",
    fileName: "S1_primer_Muhamad Khairi Bin Mohd Sayuti.pdf",
    thumbnailLabel: "PRIMER · PDF",
  },
  {
    id: "capstone-project-report",
    title: "Capstone Project Report",
    description:
      "A final written capstone deliverable documenting the Sortify AI waste classification project, its research, analysis, and outcomes.",
    buttonLabel: "View Report",
    mediaType: "document",
    fileUrl: "/k-youth/capstone-project-report.docx",
    fileName: "Capstone Project_Muhamad Khairi Bin Mohd Sayuti.docx",
    thumbnailLabel: "REPORT · DOCX",
  },
];

export const visualPortfolio: KYouthPortfolioItem[] = [
  {
    id: "mortgage-brochure",
    title: "Mortgage Plan Brochure",
    description:
      "A customer-focused mortgage brochure comparing plan options and presenting a balanced solution for a first-time condominium buyer.",
    buttonLabel: "View Brochure",
    mediaType: "pdf",
    fileUrl: "/k-youth/s2-maybank-balanced-mortgage-brochure.pdf",
    fileName: "S2_brochure_Muhamad Khairi Bin Mohd Sayuti.pdf",
    thumbnailLabel: "BROCHURE · PDF",
  },
  {
    id: "grab-presentation",
    title: "Grab e-hailing Presentation Deck",
    description:
      "A presentation deck translating Grab e-hailing research and analysis into clear business insights and recommendations.",
    buttonLabel: "View Presentation",
    mediaType: "pdf",
    fileUrl: "/k-youth/s3-presentation.pdf",
    fileName: "S3_Presentation_Muhamad Khairi Bin Mohd Sayuti.pdf",
    thumbnailLabel: "DECK · PDF",
  },
  {
    id: "capstone-presentation",
    title: "Capstone Presentation",
    description:
      "A visual summary of the capstone project, designed to communicate the research process, key findings, and proposed solution.",
    buttonLabel: "View Presentation",
    mediaType: "pdf",
    fileUrl: "/k-youth/capstone-presentation.pdf",
    fileName:
      "Capstone Project_Slide_Muhamad Khairi Bin Mohd Sayuti (1).pdf",
    thumbnailLabel: "DECK · PDF",
  },
];

export const videoPortfolio: KYouthPortfolioItem[] = [
  {
    id: "ihh-healthcare-video",
    title: "IHH Healthcare Video",
    description:
      "A recorded presentation translating IHH Healthcare research and sustainability findings into clear, audience-friendly communication.",
    buttonLabel: "Watch Video",
    mediaType: "video",
    fileUrl: "/k-youth/s1-video-presentation.mp4",
    fileName: "S1_video_Muhamad Khairi Bin Mohd Sayuti.mp4",
    thumbnailLabel: "VIDEO · MP4",
  },
];

export const dataPortfolio: KYouthPortfolioItem[] = [
  {
    id: "grab-e-hailing-analysis",
    title: "Grab E-Hailing Performance Analysis",
    description:
      "A combined Excel workbook analyzing regional and product performance, with supporting insights and growth recommendations.",
    buttonLabel: "View Workbook",
    mediaType: "excel",
    fileUrl: "/k-youth/s3-excel.xlsx",
    fileName: "S3_Excel_Muhamad Khairi Bin Mohd Sayuti.xlsx",
    thumbnailLabel: "DATA · XLSX",
    toolsUsed: "Microsoft Excel",
    keyInsight:
      "Regional and product trends are consolidated into one workbook with a dedicated insights sheet.",
  },
];
