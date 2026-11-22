import type { Metadata } from "next";
import FAQContent from "@/components/faq/FAQContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about working with Elixir Webs: timelines, development standards, custom Next.js builds, intellectual property ownership, and support.",
  openGraph: {
    title: "FAQ | Elixir Webs",
    description:
      "Everything you need to know about partnering with Elixir Webs for web development, web applications, and digital engineering.",
  },
};

export default function FAQPage() {
  return <FAQContent />;
}
