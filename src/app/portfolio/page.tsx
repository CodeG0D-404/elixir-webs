"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["All", "Websites", "SaaS", "AI & Automation", "UI/UX"];

const PROJECTS = [
  {
    id: "auris-ai",
    title: "Auris Intelligence",
    category: "AI & Automation",
    subtitle: "Enterprise LLM Knowledge Base & Workflow Automation",
    description:
      "Engineered an autonomous document extraction and contextual Q&A engine for financial services, reducing audit turnaround times by 74%.",
    tags: ["Next.js", "Python", "OpenAI", "Pinecone", "Tailwind CSS"],
    metrics: "74% Faster Audits",
    color: "from-purple-900/20 to-zinc-900/40",
  },
  {
    id: "vertex-saas",
    title: "Vertex Analytics",
    category: "SaaS",
    subtitle: "Real-time Multi-tenant Infrastructure Dashboard",
    description:
      "Full-stack SaaS platform providing serverless monitoring, custom threshold alerts, and instant WebSockets streaming telemetry.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    metrics: "$1.2M ARR Scaled",
    color: "from-blue-900/20 to-zinc-900/40",
  },
  {
    id: "nexus-health",
    title: "Nexus Digital Health",
    category: "Websites",
    subtitle: "High-Converting Patient Telehealth Portal",
    description:
      "HIPAA-compliant web platform built for seamless doctor scheduling, encrypted messaging, and sub-second page performance.",
    tags: ["Next.js 14", "Framer Motion", "Tailwind", "Vercel Edge"],
    metrics: "99/100 Web Vitals",
    color: "from-emerald-900/20 to-zinc-900/40",
  },
  {
    id: "strata-fintech",
    title: "Strata Global Pay",
    category: "UI/UX",
    subtitle: "Cross-Border B2B Payments Dashboard Design",
    description:
      "Complete design system and interactive prototype for a fintech platform managing cross-border treasury settlements.",
    tags: ["Figma Design", "Design System", "Interactive Prototype"],
    metrics: "+42% Conversion",
    color: "from-amber-900/20 to-zinc-900/40",
  },
  {
    id: "hyper-commerce",
    title: "HyperScale Brand",
    category: "Websites",
    subtitle: "Headless E-commerce Experience",
    description:
      "Custom Shopify Storefront API implementation powering dynamic 3D product previews and instant checkout flows.",
    tags: ["Next.js", "Three.js", "Shopify API", "Tailwind CSS"],
    metrics: "2.8x Sales Velocity",
    color: "from-[#9B111E]/20 to-zinc-900/40",
  },
  {
    id: "pulse-ops",
    title: "Pulse Logistics AI",
    category: "AI & Automation",
    subtitle: "Automated Supply Chain Routing",
    description:
      "Predictive AI routing pipeline integrating real-time telemetry and automated driver dispatches across 400+ vehicle fleets.",
    tags: ["FastAPI", "Python", "React", "Mapbox GL"],
    metrics: "18% Fuel Saved",
    color: "from-cyan-900/20 to-zinc-900/40",
  },
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// SELECTED WORK"
          title={
            <>
              Crafted with precision.{" "}
              <span className="text-zinc-400">Built to scale.</span>
            </>
          }
          subtitle="Explore selected digital systems, custom web applications, and AI integrations we've engineered for ambitious businesses."
        />

        {/* Filter Tabs */}
        <div className="mx-auto max-w-7xl px-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-5 py-2 text-xs font-mono tracking-wider transition-all duration-300 ${
                  activeTab === cat
                    ? "bg-white text-black font-semibold shadow-lg"
                    : "border border-white/5 bg-white/[0.03] text-zinc-400 hover:border-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <GlassCard hover className="group flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#9B111E] uppercase font-bold">
                          {project.category}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] text-zinc-300">
                          {project.metrics}
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-white group-hover:text-zinc-100 transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs text-zinc-500 font-mono">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-white/5 pt-6">
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/5 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-zinc-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href="/case-studies"
                        className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors group-hover:text-white"
                      >
                        <span>READ CASE STUDY</span>
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <CTASection
          title="Have a project in mind?"
          subtitle="Let's engineer a solution tailored specifically to your business objectives."
        />
      </PageTransition>
    </PageWrapper>
  );
}
