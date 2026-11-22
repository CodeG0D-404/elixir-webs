import type { Metadata } from "next";
import ServicesContent from "@/components/services/ServicesContent";

export const metadata: Metadata = {
  title: "Digital Services & Solutions",
  description:
    "Explore Elixir Webs' full range of digital services: Custom Website Development, Web Applications, SaaS Engineering, AI & Automation, UI/UX Design, and SEO.",
  openGraph: {
    title: "Digital Services & Solutions | Elixir Webs",
    description:
      "Modern digital solutions built to drive business growth: websites, web applications, SaaS platforms, and automation.",
  },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
