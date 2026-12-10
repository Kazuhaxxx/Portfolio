export type KYouthMediaType = "pdf" | "video" | "image" | "placeholder";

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
      "A final written capstone deliverable bringing together research, analysis, findings, and recommendations.",
    buttonLabel: "Document Pending",
    mediaType: "placeholder",
    thumbnailLabel: "REPORT · PENDING",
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
    buttonLabel: "Presentation Pending",
    mediaType: "placeholder",
    thumbnailLabel: "DECK · PENDING",
  },
  {
    id: "capstone-presentation",
    title: "Capstone Presentation",
    description:
      "A visual summary of the capstone project, designed to communicate the research process, key findings, and proposed solution.",
    buttonLabel: "Presentation Pending",
    mediaType: "placeholder",
    thumbnailLabel: "DECK · PENDING",
  },
  {
    id: "programme-photos",
    title: "Programme Photo Collection",
    description:
      "A collection of programme moments, activities, and team presentations that can be added as the visual record grows.",
    buttonLabel: "Photos Pending",
    mediaType: "image",
    thumbnailLabel: "PHOTO · PENDING",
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
    id: "grab-regional-analysis",
    title: "Grab Regional Performance Analysis",
    description:
      "An Excel-based exercise examining regional performance patterns and translating the findings into business implications.",
    buttonLabel: "Workbook Pending",
    mediaType: "placeholder",
    thumbnailLabel: "DATA · EXCEL",
    toolsUsed: "Microsoft Excel",
  },
  {
    id: "grab-product-analysis",
    title: "Grab Product Growth Analysis",
    description:
      "A product-focused analytical exercise comparing service-level performance and identifying practical opportunities for growth.",
    buttonLabel: "Workbook Pending",
    mediaType: "placeholder",
    thumbnailLabel: "DATA · EXCEL",
    toolsUsed: "Microsoft Excel",
  },
];
