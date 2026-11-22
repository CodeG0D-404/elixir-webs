import type { Metadata } from "next";
import ProcessContent from "@/components/process/ProcessContent";

export const metadata: Metadata = {
  title: "Our Engineering Process",
  description:
    "Explore how Elixir Webs takes projects from initial discovery and planning to design, development, rigorous testing, and live deployment.",
  openGraph: {
    title: "Our Process | Elixir Webs",
    description:
      "A structured 6-step engineering methodology engineered for speed, transparency, and dependable delivery.",
  },
};

export default function ProcessPage() {
  return <ProcessContent />;
}
