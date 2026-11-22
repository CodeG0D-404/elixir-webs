import type { Metadata } from "next";
import CaseStudiesContent from "@/components/case-studies/CaseStudiesContent";

export const metadata: Metadata = {
  title: "Case Studies & Architectural Solutions",
  description:
    "In-depth case studies on how Elixir Webs engineers custom software, AI document processing pipelines, and high-performance web platforms for growing businesses.",
  openGraph: {
    title: "Case Studies | Elixir Webs",
    description:
      "Explore real engineering solutions, architectural frameworks, and technical outcomes delivered by Elixir Webs.",
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
