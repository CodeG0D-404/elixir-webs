"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["All", "Websites", "SaaS", "AI & Automation", "UI/UX"];

const PROJECTS = [
  {
    id: "document-intelligence",
    title: "Document Intelligence Pipeline",
    category: "AI & Automation",
    subtitle: "Automated OCR & Contextual Knowledge Extraction",
    description:
      "Engineered an automated document extraction and query retrieval engine for professional services, eliminating manual filing delays and data-entry errors.",
    tags: ["Next.js", "Python", "FastAPI", "Vector Search", "Tailwind CSS"],
    metrics: "Automated Pipeline",
  },
  {
    id: "infrastructure-analytics",
    title: "Multi-Tenant Infrastructure Console",
    category: "SaaS",
    subtitle: "Real-Time Systems Telemetry & Alerting Dashboard",
    description:
      "Full-stack SaaS platform providing serverless monitoring, custom threshold alerts, and instant WebSockets streaming telemetry for operations teams.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe API"],
    metrics: "Real-Time Telemetry",
  },
  {
    id: "patient-telehealth",
    title: "Healthcare Service & Booking Portal",
    category: "Websites",
    subtitle: "High-Performance Patient Discovery & Scheduling",
    description:
      "Modern web portal engineered for seamless appointment booking, clear service navigation, and sub-2s mobile loading speeds.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Vercel Edge"],
    metrics: "Sub-2s Page Loads",
  },
  {
    id: "fintech-treasury-ui",
    title: "Commercial Treasury Interface",
    category: "UI/UX",
    subtitle: "B2B Payments Dashboard Design System",
    description:
      "Complete design system and interactive prototype for a modern financial platform managing cross-border transactions and account settlements.",
    tags: ["Figma Design", "Design System", "Interactive Prototype"],
    metrics: "Custom Figma System",
  },
  {
    id: "headless-storefront",
    title: "Headless E-Commerce Architecture",
    category: "Websites",
    subtitle: "Custom API-Driven Storefront & Checkout",
    description:
      "Custom headless storefront implementation featuring instant client-side route transitions, responsive product catalogs, and frictionless checkout flows.",
    tags: ["Next.js", "TypeScript", "Headless API", "Tailwind CSS"],
    metrics: "Next.js Edge Build",
  },
  {
    id: "logistics-dispatch",
    title: "Logistics Operations Pipeline",
    category: "AI & Automation",
    subtitle: "Automated Dispatch & Driver Routing Integration",
    description:
      "Centralized operational routing pipeline integrating live vehicle status telemetry and automated job assignments across regional distribution networks.",
    tags: ["Node.js", "Python", "React", "REST APIs"],
    metrics: "Zero Manual Handoff",
  },
];

export default function PortfolioContent() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// SELECTED WORK & ARCHITECTURES"
          title={
            <>
              Crafted with precision.{" "}
              <span className="text-[#9B111E]">Built to scale.</span>
            </>
          }
          subtitle="Explore selected digital systems, custom web applications, SaaS platforms, and automation workflows engineered by Elixir Webs."
        />

        {/* Filter Tabs */}
        <div className="mx-auto max-w-7xl px-6 mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-5 py-2 text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === cat
                    ? "bg-[#9B111E] text-white font-semibold shadow-lg"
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
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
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

                      <p className="mt-4 text-sm text-zinc-400 leading-relaxed font-normal">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-white/5 pt-6">
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/5 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href="/case-studies"
                        className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 transition-colors group-hover:text-[#9B111E]"
                      >
                        <span>READ ARCHITECTURE DEEP DIVE</span>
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
          title="Have a specific project in mind?"
          subtitle="Let's engineer a solution tailored to your operational requirements and commercial goals."
        />
      </PageTransition>
    </PageWrapper>
  );
}
