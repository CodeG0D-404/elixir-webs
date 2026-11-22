import type { Metadata } from "next";
import BlogContent from "@/components/blog/BlogContent";

export const metadata: Metadata = {
  title: "Insights & Technical Deep Dives",
  description:
    "Articles and insights from Elixir Webs on Next.js performance, SaaS architecture, web development benchmarks, and AI workflows.",
  openGraph: {
    title: "Blog & Insights | Elixir Webs",
    description:
      "Technical deep dives and practical perspectives on modern software and digital engineering.",
  },
};

export default function BlogPage() {
  return <BlogContent />;
}
