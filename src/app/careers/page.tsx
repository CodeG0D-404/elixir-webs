import type { Metadata } from "next";
import CareersContent from "@/components/careers/CareersContent";

export const metadata: Metadata = {
  title: "Careers & Opportunities",
  description:
    "Join the team at Elixir Webs. Explore career opportunities for full-stack engineers, UI/UX designers, and automation specialists.",
  openGraph: {
    title: "Careers | Elixir Webs",
    description:
      "Build high-standard digital engineering systems with Elixir Webs. Remote-first studio culture.",
  },
};

export default function CareersPage() {
  return <CareersContent />;
}
