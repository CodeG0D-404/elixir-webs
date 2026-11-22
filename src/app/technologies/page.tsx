import type { Metadata } from "next";
import TechnologiesContent from "@/components/technologies/TechnologiesContent";

export const metadata: Metadata = {
  title: "Engineering & Quality Standards",
  description:
    "Explore the engineering benchmarks, performance criteria, security standards, and uptime architecture behind every Elixir Webs solution.",
  openGraph: {
    title: "Engineering & Quality Standards | Elixir Webs",
    description:
      "Sub-2s page load standards, Next.js architecture, enterprise data security, and high-reliability systems by Elixir Webs.",
  },
};

export default function TechnologiesPage() {
  return <TechnologiesContent />;
}
