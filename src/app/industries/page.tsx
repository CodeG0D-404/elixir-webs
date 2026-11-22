import type { Metadata } from "next";
import IndustriesContent from "@/components/industries/IndustriesContent";

export const metadata: Metadata = {
  title: "Industry Expertise & Digital Solutions",
  description:
    "Tailored digital engineering solutions for Fintech, Software, Healthcare, E-Commerce, Real Estate, and Education by Elixir Webs.",
  openGraph: {
    title: "Industries | Elixir Webs",
    description:
      "Sector-specific websites, applications, and automation systems engineered for high-growth companies.",
  },
};

export default function IndustriesPage() {
  return <IndustriesContent />;
}
