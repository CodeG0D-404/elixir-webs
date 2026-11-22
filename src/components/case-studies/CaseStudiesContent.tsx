"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const CASE_STUDIES = [
  {
    category: "AI & WORKFLOW AUTOMATION",
    title: "Document Intelligence & Contextual Search Pipeline",
    challenge:
      "Operational teams faced heavy backlogs processing complex unstructured documents, financial records, and regulatory disclosures manually. Information retrieval was slow, and error rates in manual data entry were accumulating.",
    solution:
      "Elixir Webs engineered a dedicated AI document intelligence pipeline. Using structured document parsing, vector embeddings, and an internal analyst console, we enabled instantaneous semantic search, automatic categorization, and direct citation links to source files.",
    results: [
      "Instantaneous semantic search and query retrieval across document repositories",
      "Elimination of manual copy-paste workflows and re-keying bottlenecks",
      "Granular role-based permissions protecting sensitive organizational data",
      "Fully documented API endpoints for integration with internal database tools",
    ],
    tech: ["Next.js", "TypeScript", "Python", "FastAPI", "Vector Search", "Tailwind CSS"],
  },
  {
    category: "ENTERPRISE SAAS ARCHITECTURE",
    title: "Sub-100ms Real-Time Analytics & Monitoring Dashboard",
    challenge:
      "A growing SaaS platform suffered from high initial load times and database latency during peak user activity. Sluggish interface feedback and delayed real-time updates were causing user frustration and administrative friction.",
    solution:
      "We re-architected the frontend to Next.js running on Edge CDN nodes, implemented WebSockets for continuous live data streaming, and refactored the database query and caching layers for optimal response velocity.",
    results: [
      "Global edge delivery achieving sub-2s initial paint and fast query responses",
      "Continuous real-time WebSockets streaming eliminating expensive polling",
      "Reliable uptime and data consistency across heavy concurrent user sessions",
      "Modular design system allowing new analytics modules to deploy without friction",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "WebSockets", "Vercel Edge"],
  },
  {
    category: "HEADLESS E-COMMERCE",
    title: "High-Performance Modern Storefront & Checkout Architecture",
    challenge:
      "An established retail brand relied on a rigid, bloated legacy CMS that degraded mobile performance, loaded unnecessary scripts, and created friction during checkout, leading to high drop-off rates.",
    solution:
      "Elixir Webs developed a headless commerce architecture using Next.js, headless catalog APIs, and a streamlined checkout flow. Every asset and product route was compiled for instant edge loading with optimized mobile UX.",
    results: [
      "Flawless mobile responsiveness with 95+ Core Web Vitals score",
      "Instant page transitions and thumb-friendly checkout navigation",
      "Unified inventory and payment webhook synchronization",
      "Full source code ownership with zero dependence on rigid commercial templates",
    ],
    tech: ["Next.js", "Headless Commerce API", "Framer Motion", "Tailwind CSS"],
  },
];

export default function CaseStudiesContent() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// ARCHITECTURE DEEP DIVES"
          title={
            <>
              Concrete challenges.{" "}
              <span className="text-zinc-400">Engineered solutions.</span>
            </>
          }
          subtitle="Explore detailed breakdowns of how Elixir Webs diagnoses technical bottlenecks, designs clean architectures, and delivers dependable digital platforms."
        />

        <section className="mx-auto max-w-7xl px-6 pb-24 space-y-12">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="p-8 md:p-12">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6">
                  <div>
                    <span className="font-mono text-xs text-[#9B111E] uppercase font-bold tracking-widest block mb-1">
                      {study.category} // CASE STUDY 0{idx + 1}
                    </span>
                    <h2 className="text-2xl font-bold text-white md:text-3xl">
                      {study.title}
                    </h2>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#9B111E] px-5 py-2.5 font-mono text-xs text-white uppercase tracking-wider transition-all hover:bg-[#b81423]"
                  >
                    <span>DISCUSS SIMILAR PROJECT</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Challenge & Solution Grid */}
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block">
                      // The Business Challenge
                    </span>
                    <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                      {study.challenge}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block">
                      // The Engineering Solution
                    </span>
                    <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Technical Outcomes */}
                <div className="mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-6">
                  <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-4 font-semibold">
                    // Verifiable Technical Deliverables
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
                  <span className="font-mono text-xs text-zinc-500 mr-2 uppercase">STACK:</span>
                  {study.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/5 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-zinc-300"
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
          title="Have a technical challenge to solve?"
          subtitle="Let's analyze your current digital bottlenecks and map out a clean engineering roadmap."
        />
      </PageTransition>
    </PageWrapper>
  );
}
