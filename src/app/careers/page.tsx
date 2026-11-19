"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ArrowRight, MapPin, Briefcase, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const ROLES = [
  {
    title: "Senior Full-Stack Engineer (Next.js / TypeScript)",
    location: "Remote (Global)",
    type: "Full-time",
    department: "ENGINEERING",
    description:
      "Lead frontend architecture and serverless backend integrations across client SaaS platforms and high-performance web products.",
    requirements: [
      "4+ years with React, Next.js App Router & TypeScript",
      "Proven experience with PostgreSQL, Supabase & REST/GraphQL APIs",
      "Deep understanding of browser performance & Web Vitals",
    ],
  },
  {
    title: "AI & Automation Engineer (Python / LangChain)",
    location: "Remote (Global)",
    type: "Full-time",
    department: "AI & SYSTEMS",
    description:
      "Design and deploy enterprise RAG pipelines, LLM agentic workflows, and document intelligence systems.",
    requirements: [
      "3+ years with Python, FastAPI, and vector databases (Pinecone/Weaviate)",
      "Hands-on experience embedding OpenAI/Anthropic APIs in production",
      "Strong understanding of prompt engineering and RAG evaluation",
    ],
  },
  {
    title: "Senior Product Designer (UI / UX & Design Systems)",
    location: "Remote (Global)",
    type: "Full-time",
    department: "DESIGN",
    description:
      "Craft high-fidelity Figma interfaces, component libraries, and interactive prototypes for SaaS tools and web experiences.",
    requirements: [
      "4+ years designing web apps, dashboards, and digital products",
      "Mastery of Figma variables, auto-layout, and interactive prototyping",
      "Ability to translate complex user flows into intuitive interfaces",
    ],
  },
];

const PERKS = [
  "100% Remote-first work culture",
  "Competitive compensation & performance bonuses",
  "Latest Apple hardware & workstation budget",
  "Unlimited PTO with mandatory minimums",
  "Direct ownership of high-impact engineering projects",
  "Annual team retreats and learning stipends",
];

export default function CareersPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// JOIN THE STUDIO"
          title={
            <>
              Build the future of digital engineering{" "}
              <span className="text-zinc-400">with us.</span>
            </>
          }
          subtitle="We are a small, elite team of engineers and designers building high-impact software for ambitious companies worldwide."
        />

        {/* Culture / Perks */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <GlassCard className="p-8 md:p-12">
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-4">
              // STUDIO CULTURE
            </span>
            <h2 className="text-2xl font-bold text-white mb-6">
              High autonomy, zero bureaucracy, obsession with craft.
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
            <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase block mb-2">
              // OPEN POSITIONS
            </span>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Current Openings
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
                        <MapPin size={13} /> {role.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={13} /> {role.type}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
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
                      className="inline-flex items-center gap-2 rounded-lg bg-[#9B111E] px-6 py-3 font-mono text-xs font-medium text-white transition-all hover:bg-[#b81423]"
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
          subtitle="We are always looking for exceptional engineers and designers. Send us your portfolio or GitHub."
        />
      </PageTransition>
    </PageWrapper>
  );
}
