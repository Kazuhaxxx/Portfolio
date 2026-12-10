import type { Metadata } from "next";
import { KYouthPortfolio } from "@/components/sections/KYouthPortfolio";

export const metadata: Metadata = {
  title: "K-Youth Programme Portfolio",
  description:
    "A detailed overview of Muhamad Khairi's UiTM K-Youth Nurture Programme written, visual, video, and data portfolio.",
};

export default function KYouthPage() {
  return <KYouthPortfolio />;
}
