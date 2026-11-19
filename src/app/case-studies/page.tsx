"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { CheckCircle2, TrendingUp, Cpu, Zap } from "lucide-react";
import Link from "next/link";

const CASE_STUDIES = [
  {
    client: "Auris Intelligence",
    industry: "Fintech & AI",
    title: "Scaling Financial Document Auditing by 74% with Custom RAG Architecture",
    challenge:
      "Auris processed thousands of unformatted PDF financial disclosures manually every month. Compliance officers spent over 14 hours per document cross-referencing regulatory updates against historical ledgers, creating severe operational bottlenecks.",
    solution:
      "Elixir Webs engineered an end-to-end AI document intelligence pipeline. Utilizing custom OCR parsing, vector embeddings in Pinecone, and tailored LLM agents, we built an intuitive analyst dashboard allowing instant query retrieval with source citation links.",
    results: [
      "74% reduction in document audit turnaround time",
      "99.4% accuracy rate on regulatory clause extraction",
      "$320,000 estimated annual operational cost savings",
      "Zero compliance breach incidents since deployment",
    ],
    tech: ["Next.js 14", "Python", "FastAPI", "OpenAI API", "Pinecone Vector DB", "Tailwind CSS"],
  },
  {
    client: "Vertex Systems",
    industry: "Enterprise SaaS",
    title: "From Monolith to Sub-100ms Edge Infrastructure Architecture",
    challenge:
      "Vertex's legacy dashboard suffered from 4.2-second initial page loads and frequent database locks during peak analytics spikes. Customer churn was climbing due to sluggish UI feedback and delayed real-time reports.",
    solution:
      "We re-engineered the front-end application to Next.js running on Vercel's Edge Network, replaced heavy REST polling with WebSocket stream subscriptions, and redesigned the database query layer with optimized PostgreSQL indexing.",
    results: [
      "Page load speed improved from 4.2s to 180ms",
      "99.99% system uptime maintained through 5x traffic surge",
      "+38% boost in user monthly active session length",
      "Customer churn dropped by 62% within first 90 days",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "WebSockets", "Vercel"],
  },
  {
    client: "HyperScale Commerce",
    industry: "E-Commerce & Retail",
    title: "Rebuilding a Headless 3D Storefront for 2.8x Sales Velocity",
    challenge:
      "HyperScale wanted to showcase complex customizable products with interactive 3D viewports. Traditional Shopify liquid templates crashed on mobile devices and resulted in severe bounce rates.",
    solution:
      "Elixir Webs developed a headless Shopify architecture powered by Next.js and Three.js. We implemented progressive WebGL model loading, instant client-side route transitions, and streamlined 1-click checkout integration.",
    results: [
      "2.8x increase in product page add-to-cart conversion",
      "Mobile bounce rate decreased from 58% to 19%",
      "Lighthouse performance score boosted from 32 to 98",
      "Featured on major design & web performance showcases",
    ],
    tech: ["Next.js", "Three.js / WebGL", "Shopify Storefront API", "Framer Motion", "Tailwind CSS"],
  },
];

export default function CaseStudiesPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// DEEP DIVE"
          title={
            <>
              Real challenges.{" "}
              <span className="text-zinc-400">Measurable outcomes.</span>
            </>
          }
          subtitle="Explore detailed breakdowns of how we diagnose complex problems, design clean systems, and deliver tangible ROI for our partners."
        />

        <section className="mx-auto max-w-7xl px-6 pb-24 space-y-16">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
            >
              <GlassCard className="p-8 md:p-12">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-8">
                  <div>
                    <span className="font-mono text-xs text-[#9B111E] uppercase font-bold tracking-widest block mb-1">
                      {study.industry} // CASE STUDY 0{idx + 1}
                    </span>
                    <h2 className="text-2xl font-bold text-white md:text-3xl">
                      {study.client}
                    </h2>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#9B111E] hover:text-white"
                  >
                    DISCUSS SIMILAR PROJECT →
                  </Link>
                </div>

                <h3 className="mt-8 text-xl font-semibold text-white leading-snug">
                  {study.title}
                </h3>

                {/* Challenge & Solution Grid */}
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block">
                      // The Challenge
                    </span>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block">
                      // The Solution
                    </span>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Results Section */}
                <div className="mt-10 rounded-xl border border-white/5 bg-white/[0.02] p-6">
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-4">
                    // Key Outcomes & ROI Metrics
                  </span>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {study.results.map((res) => (
                      <div key={res} className="flex items-start gap-3 text-sm text-zinc-300">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#9B111E]" />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mt-8 flex flex-wrap items-center gap-2 pt-6 border-t border-white/5">
                  <span className="font-mono text-xs text-zinc-500 mr-2">Tech Stack:</span>
                  {study.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/5 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </section>

        <CTASection
          title="Want results like these for your business?"
          subtitle="Let's analyze your current digital bottleneck and map out an engineering plan."
        />
      </PageTransition>
    </PageWrapper>
  );
}
