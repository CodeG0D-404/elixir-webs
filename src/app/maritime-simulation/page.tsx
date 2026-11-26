import type { Metadata } from "next";
import PageWrapper from "@/components/ui/PageWrapper";
import MaritimeSimulationContent from "@/components/maritime/MaritimeSimulationContent";

export const metadata: Metadata = {
  title: {
    absolute:
      "Maritime Simulation Software | GMDSS, ERS & Advanced IGF | Elixir Webs",
  },
  description:
    "Explore Elixir Webs maritime simulation software for GMDSS, Engine Room and Advanced IGF training. STCW-aligned simulators for maritime institutes.",
  openGraph: {
    title:
      "Maritime Simulation Software | GMDSS, ERS & Advanced IGF | Elixir Webs",
    description:
      "Explore Elixir Webs maritime simulation software for GMDSS, Engine Room and Advanced IGF training. STCW-aligned simulators for maritime institutes.",
    url: "/maritime-simulation",
    type: "website",
  },
};

export default function MaritimeSimulationPage() {
  return (
    <PageWrapper>
      <MaritimeSimulationContent />
    </PageWrapper>
  );
}
