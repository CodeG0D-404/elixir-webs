"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Cpu, Globe, Layout } from "lucide-react";

interface SolutionBlueprint {
  id: string;
  name: string;
  category: string;
  architectureHighlight: string;
  scope: string;
  businessProblem: string;
  technicalSolution: string;
  engineeringDeliverables: string[];
  techStack: string[];
}

const BLUEPRINTS: SolutionBlueprint[] = [
  {
    id: "corporate-platform",
    name: "Conversion-Focused Corporate Presence",
    category: "Website Engineering",
    architectureHighlight: "Sub-2s Edge Delivery",
    scope: "B2B & Professional Services",
    businessProblem:
      "Businesses with slow, generic websites fail to establish immediate trust, experience high bounce rates on mobile, and lose qualified inbound inquiries to competitors.",
    technicalSolution:
      "Engineered on Next.js with global edge rendering, clean semantic HTML, structured metadata, and streamlined discovery pathways designed to guide visitors into qualified calls.",
    engineeringDeliverables: [
      "Custom responsive design system with zero template bloat",
      "Core Web Vitals optimized for 95+ PageSpeed performance",
      "Structured SEO schema and OpenGraph social metadata",
      "Direct CRM and email lead capture webhook pipeline",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel Edge"],
  },
  {
    id: "operations-portal",
    name: "Custom Enterprise Operations Portal",
    category: "Web Application",
    architectureHighlight: "Role-Based Security",
    scope: "Internal Teams & Client Portals",
    businessProblem:
      "Operational teams relying on disjointed spreadsheets and manual communication suffer from duplicated data entry, delayed approvals, and operational friction.",
    technicalSolution:
      "Centralized web application with granular permission levels, real-time database synchronization, automated status tracking, and audit logging.",
    engineeringDeliverables: [
      "Role-based access control (Admin, Staff, Client views)",
      "Real-time operational dashboard with data filtering",
      "Automated document and status notification pipeline",
      "End-to-end encrypted session and credential handling",
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "saas-infrastructure",
    name: "Multi-Tenant SaaS Product Platform",
    category: "SaaS Development",
    architectureHighlight: "Automated Billing & Onboarding",
    scope: "Software Products & Platforms",
    businessProblem:
      "Founders launching subscription software often get bogged down building billing, authentication, and user access from scratch rather than focusing on their core value proposition.",
    technicalSolution:
      "Complete SaaS foundation incorporating automated tier management, recurring subscription webhooks, frictionless onboarding flows, and customer management dashboards.",
    engineeringDeliverables: [
      "Automated subscription billing integration",
      "Interactive onboarding and self-service workspace setup",
      "Customer usage metrics and administrative control console",
      "Documented REST / webhook endpoints for customer integrations",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe API"],
  },
  {
    id: "workflow-automation",
    name: "Automated Lead & Data Pipeline",
    category: "AI & Workflow Automation",
    architectureHighlight: "Zero Manual Re-entry",
    scope: "Business Digitalization",
    businessProblem:
      "Inbound inquiries, customer documents, and support questions require manual staff triage, leading to delayed response times and lost customer opportunities.",
    technicalSolution:
      "Automated ingestion pipeline that captures, validates, categorizes, and distributes customer data to the right team members instantly with automated notifications.",
    engineeringDeliverables: [
      "Automated lead qualification and CRM routing",
      "Document parsing and data standardization workflows",
      "Multi-channel automated customer confirmations",
      "Real-time failure alerting and operational health monitors",
    ],
    techStack: ["Node.js", "Python", "REST APIs", "Cloud Functions"],
  },
];

export default function OutcomesShowcase() {
  const [activeBlueprint, setActiveBlueprint] = useState<SolutionBlueprint>(BLUEPRINTS[0]);

  return (
    <section id="work" className="relative py-28 lg:py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="container-elixir relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-4 font-semibold">
            // 05. TECHNICAL BLUEPRINTS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Architecture models engineered for reliability.
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
            We build digital systems around rigorous engineering frameworks. Explore how we structure
            websites, applications, and automation systems to solve concrete operational and commercial requirements.
          </p>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Blueprint Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {BLUEPRINTS.map((bp) => {
              const isActive = bp.id === activeBlueprint.id;
              return (
                <button
                  key={bp.id}
                  onClick={() => setActiveBlueprint(bp)}
                  className={`
                    w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer
                    ${
                      isActive
                        ? "bg-zinc-950/90 border-[#9B111E]/50 shadow-[0_0_25px_rgba(155,17,30,0.08)]"
                        : "bg-zinc-950/30 border-white/5 hover:border-zinc-800 hover:bg-zinc-950/60"
                    }
                  `}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                        {bp.category}
                      </span>
                      <h3 className="font-bold text-white text-base sm:text-lg">
                        {bp.name}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 font-mono">
                        {bp.scope}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`font-mono text-xs font-semibold ${isActive ? "text-[#9B111E]" : "text-zinc-500"}`}>
                        {bp.architectureHighlight}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Architecture Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBlueprint.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-950/60
                  backdrop-blur-md
                  p-8
                  md:p-10
                  relative
                  overflow-hidden
                "
              >
                {/* Header of Active Card */}
                <div className="flex flex-wrap justify-between items-start gap-4 pb-6 border-b border-white/10">
                  <div>
                    <span className="font-mono text-xs text-[#9B111E] uppercase tracking-wider block mb-1">
                      // {activeBlueprint.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                      {activeBlueprint.name}
                    </h3>
                  </div>

                  <div className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                    {activeBlueprint.architectureHighlight}
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {/* Business Challenge */}
                  <div>
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase block mb-1.5">
                      THE BUSINESS PROBLEM
                    </span>
                    <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                      {activeBlueprint.businessProblem}
                    </p>
                  </div>

                  {/* Technical Solution */}
                  <div>
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase block mb-1.5">
                      OUR ENGINEERING SOLUTION
                    </span>
                    <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                      {activeBlueprint.technicalSolution}
                    </p>
                  </div>

                  {/* Engineering Deliverables */}
                  <div>
                    <span className="font-mono text-[11px] tracking-wider text-[#9B111E] uppercase font-bold block mb-2.5">
                      KEY DELIVERABLES & STANDARDS
                    </span>
                    <ul className="space-y-2">
                      {activeBlueprint.engineeringDeliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <CheckCircle2 size={16} className="text-[#9B111E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 uppercase mr-1">STACK:</span>
                      {activeBlueprint.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-white/[0.04] border border-white/10 px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-zinc-300 hover:text-white transition-colors"
                    >
                      <span>Explore all projects</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
