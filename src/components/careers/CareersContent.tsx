"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ArrowRight, MapPin, Briefcase, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const ROLES = [
  {
    title: "Senior Full-Stack Engineer (Next.js / TypeScript)",
    location: "Remote (Global)",
    type: "Full-time / Contract",
    department: "ENGINEERING",
    description:
      "Architect frontend and full-stack solutions across client platforms, ensuring sub-2s performance, clean typed code, and robust API integrations.",
    requirements: [
      "Extensive experience with React, Next.js App Router & TypeScript",
      "Proficiency with modern database workflows (PostgreSQL, Supabase, Prisma)",
      "Strong command of web performance optimization and Core Web Vitals",
    ],
  },
  {
    title: "AI & Workflow Automation Specialist",
    location: "Remote (Global)",
    type: "Full-time / Contract",
    department: "AI & SYSTEMS",
    description:
      "Design and deploy business automations, document intelligence pipelines, and API integrations that eliminate operational friction.",
    requirements: [
      "Hands-on experience with Python, Node.js, and cloud functions",
      "Demonstrated experience building automated data ingestion pipelines",
      "Solid understanding of webhook security and error-handling fallbacks",
    ],
  },
  {
    title: "Product Designer (UI / UX & Design Systems)",
    location: "Remote (Global)",
    type: "Full-time / Contract",
    department: "DESIGN",
    description:
      "Craft high-fidelity Figma interfaces, component libraries, and interactive prototypes for modern web experiences and SaaS portals.",
    requirements: [
      "Strong portfolio designing web applications, landing pages, and dashboards",
      "Mastery of Figma auto-layout, design tokens, and interactive prototyping",
      "Deep understanding of conversion psychology and modern typography",
    ],
  },
];

const PERKS = [
  "100% Remote-first work model",
  "Competitive compensation based on craft and output",
  "Direct collaboration with studio founders and senior peers",
  "Focus on deep work and zero bureaucratic overhead",
  "Direct ownership of high-impact engineering projects",
  "Continuous learning stipends and tooling budget",
];

export default function CareersContent() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// JOIN THE STUDIO"
          title={
            <>
              Build high-standard digital systems{" "}
              <span className="text-[#9B111E]">with Elixir Webs.</span>
            </>
          }
          subtitle="We are a focused team of engineers and designers crafting high-impact digital solutions for growing companies worldwide."
        />

        {/* Culture / Perks */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <GlassCard className="p-8 md:p-12">
            <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-4 font-semibold">
              // STUDIO CULTURE
            </span>
            <h2 className="text-2xl font-bold text-white mb-6">
              High autonomy, clear standards, and an obsession with craftsmanship.
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PERKS.map((perk) => (
                <div key={perk} className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-[#9B111E] shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* Open Roles */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="mb-10 text-center">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#9B111E] uppercase block mb-2 font-semibold">
              // CURRENT OPENINGS
            </span>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Available Positions
            </h2>
          </div>

          <div className="space-y-6">
            {ROLES.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard hover className="p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6">
                    <div>
                      <span className="font-mono text-[10px] text-[#9B111E] font-bold uppercase tracking-widest block mb-1">
                        {role.department}
                      </span>
                      <h3 className="text-xl font-bold text-white">{role.title}</h3>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-[#9B111E]" /> {role.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={13} /> {role.type}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed font-normal">
                    {role.description}
                  </p>

                  <div className="mt-6">
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-2">
                      // Key Requirements
                    </span>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {role.requirements.map((req) => (
                        <li key={req} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#9B111E]" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#9B111E] px-6 py-3 font-mono text-xs font-medium text-white transition-all hover:bg-[#b81423]"
                    >
                      APPLY FOR THIS ROLE <ArrowRight size={14} />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <CTASection
          title="Don't see a position matching your skillset?"
          subtitle="We are always glad to connect with talented engineers and designers. Reach out with your portfolio or GitHub."
        />
      </PageTransition>
    </PageWrapper>
  );
}
