import type { Metadata } from "next";
import PortfolioContent from "@/components/portfolio/PortfolioContent";

export const metadata: Metadata = {
  title: "Selected Work & Case Architectures",
  description:
    "Explore digital systems, web applications, and SaaS platforms engineered by Elixir Webs. Custom builds engineered for speed, reliability, and business impact.",
  openGraph: {
    title: "Selected Work | Elixir Webs",
    description:
      "Explore high-performance websites, custom web applications, SaaS platforms, and AI automations built by Elixir Webs.",
  },
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
