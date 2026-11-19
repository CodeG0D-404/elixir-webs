"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ArrowUpRight, Clock, Tag } from "lucide-react";
import Link from "next/link";

const POSTS = [
  {
    id: "nextjs-15-performance-guide",
    title: "Architecting Next.js 15 for Sub-100ms Global Latency",
    category: "ENGINEERING",
    date: "Aug 02, 2026",
    readTime: "6 min read",
    excerpt:
      "A deep dive into partial prerendering, edge caching strategies, and optimizing server component bundles for high-traffic web applications.",
  },
  {
    id: "rag-vs-fine-tuning-llms",
    title: "RAG vs Fine-Tuning: Choosing the Right AI Architecture for Enterprise Data",
    category: "AI & AUTOMATION",
    date: "Jul 24, 2026",
    readTime: "8 min read",
    excerpt:
      "Comparing retrieval-augmented generation against custom model fine-tuning when building domain-specific enterprise knowledge tools.",
  },
  {
    id: "saas-multi-tenant-security",
    title: "Designing Multi-Tenant Database Isolation in PostgreSQL & Supabase",
    category: "SAAS ARCHITECTURE",
    date: "Jul 12, 2026",
    readTime: "10 min read",
    excerpt:
      "How to implement Row Level Security (RLS), schema separation, and tenant isolation policies that pass enterprise compliance security audits.",
  },
  {
    id: "why-we-abandoned-page-builders",
    title: "Why High-Growth Startups are Moving Away from No-Code & Page Builders",
    category: "PRODUCT STRATEGY",
    date: "Jun 28, 2026",
    readTime: "5 min read",
    excerpt:
      "Examining the technical debt, SEO ceiling, and performance penalties of visual site builders — and why code-first platforms win at scale.",
  },
  {
    id: "design-systems-for-developers",
    title: "Building Figma Design Systems That Handoff Seamlessly to Code",
    category: "UI/UX DESIGN",
    date: "Jun 15, 2026",
    readTime: "7 min read",
    excerpt:
      "Structuring design tokens, component variants, and interactive states in Figma to map 1:1 with Tailwind CSS and React component props.",
  },
  {
    id: "web-vitals-core-optimization",
    title: "Mastering Core Web Vitals: Fixing LCP and CLS in 2026",
    category: "PERFORMANCE",
    date: "May 30, 2026",
    readTime: "6 min read",
    excerpt:
      "Practical techniques for diagnosing layout shifts, optimizing image loading, and achieving perfect 100/100 Google Lighthouse scores.",
  },
];

export default function BlogPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// INSIGHTS & ENGINEERING"
          title={
            <>
              Articles, benchmarks &{" "}
              <span className="text-zinc-400">technical deep dives.</span>
            </>
          }
          subtitle="Thoughts on web engineering, AI architecture, SaaS product design, and digital performance from our engineering studio team."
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

                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6 text-xs text-zinc-500 font-mono">
                    <span>{post.date}</span>
                    <span className="inline-flex items-center gap-1 text-zinc-400 group-hover:text-white transition-colors">
                      READ ARTICLE <ArrowUpRight size={13} />
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <CTASection
          title="Want to collaborate on an engineering topic or case study?"
          subtitle="Get in touch with our editorial and technical research team."
        />
      </PageTransition>
    </PageWrapper>
  );
}
