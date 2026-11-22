"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";

const POSTS = [
  {
    id: "nextjs-15-performance-guide",
    title: "Architecting Next.js for Sub-100ms Global Latency",
    category: "ENGINEERING",
    date: "2026",
    readTime: "6 min read",
    excerpt:
      "A deep dive into partial prerendering, edge caching strategies, and optimizing server component bundles for high-traffic web applications.",
  },
  {
    id: "rag-vs-fine-tuning-llms",
    title: "Document Retrieval vs Fine-Tuning: Practical AI Architectures for Enterprise Data",
    category: "AI & AUTOMATION",
    date: "2026",
    readTime: "8 min read",
    excerpt:
      "Comparing retrieval-augmented generation against custom model fine-tuning when building domain-specific enterprise knowledge tools.",
  },
  {
    id: "saas-multi-tenant-security",
    title: "Designing Multi-Tenant Database Isolation in PostgreSQL",
    category: "SAAS ARCHITECTURE",
    date: "2026",
    readTime: "10 min read",
    excerpt:
      "How to implement Row Level Security (RLS), schema separation, and tenant isolation policies that pass enterprise security audits.",
  },
  {
    id: "why-we-abandoned-page-builders",
    title: "Why High-Growth Companies Move Away from Visual Site Builders",
    category: "PRODUCT STRATEGY",
    date: "2026",
    readTime: "5 min read",
    excerpt:
      "Examining the technical debt, SEO ceilings, and performance penalties of drag-and-drop site builders — and why code-first platforms scale better.",
  },
  {
    id: "design-systems-for-developers",
    title: "Building Figma Design Systems That Handoff Cleanly to Code",
    category: "UI/UX DESIGN",
    date: "2026",
    readTime: "7 min read",
    excerpt:
      "Structuring design tokens, component variants, and interactive states in Figma to map 1:1 with Tailwind CSS and React component props.",
  },
  {
    id: "web-vitals-core-optimization",
    title: "Mastering Core Web Vitals: Diagnosing LCP and Cumulative Layout Shift",
    category: "PERFORMANCE",
    date: "2026",
    readTime: "6 min read",
    excerpt:
      "Practical techniques for eliminating layout shifts, optimizing image loading, and achieving top Google Lighthouse performance scores.",
  },
];

export default function BlogContent() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// INSIGHTS & ENGINEERING"
          title={
            <>
              Articles, benchmarks &{" "}
              <span className="text-[#9B111E]">technical insights.</span>
            </>
          }
          subtitle="Perspectives on web engineering, software architecture, SaaS product design, and digital performance from our studio."
        />

        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard hover className="group flex h-full flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#9B111E] font-bold uppercase">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                        <Clock size={11} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-white group-hover:text-zinc-100 transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed font-normal">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6 text-xs text-zinc-500 font-mono">
                    <span>{post.date}</span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-zinc-400 group-hover:text-[#9B111E] transition-colors"
                    >
                      READ MORE <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <CTASection
          title="Want to collaborate or discuss a technical topic?"
          subtitle="Get in touch with our engineering and research team."
        />
      </PageTransition>
    </PageWrapper>
  );
}
