"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ShieldCheck, Zap, Lock, CheckCircle2, RefreshCw } from "lucide-react";

const QUALITY_STANDARDS = [
  {
    icon: Zap,
    category: "Performance & Speed Benchmarks",
    description: "Every digital system we deliver is engineered to render in under 2 seconds and handle high concurrent traffic.",
    standards: [
      { name: "Sub-2s Global Load Times", desc: "Edge-cached static and server-rendered assets delivered instantaneously to global visitors." },
      { name: "95+ Lighthouse Ratings", desc: "Strict adherence to Core Web Vitals across performance, accessibility, and best practices." },
      { name: "Zero Client Bloat", desc: "Clean TypeScript and React components with zero unnecessary third-party tracking scripts." },
    ],
  },
  {
    icon: Lock,
    category: "Security & Data Protection",
    description: "Enterprise-grade encryption and access controls safeguarding your business records and client data.",
    standards: [
      { name: "Encrypted Transport & Storage", desc: "Industry-standard SSL/TLS encryption for all in-transit requests and secure credential vaults." },
      { name: "Role-Based Access Control", desc: "Granular authorization ensuring team members and clients only access their assigned scopes." },
      { name: "Proactive Security Hygiene", desc: "Continuous automated dependency scanning and prompt vulnerability patching." },
    ],
  },
  {
    icon: ShieldCheck,
    category: "Reliability & Uptime SLA",
    description: "Engineered for continuous availability so your marketing funnels and operations run without disruption.",
    standards: [
      { name: "99.9% Uptime Architecture", desc: "Deployed across redundant global CDN networks with automated failover routing." },
      { name: "Automated Off-Site Backups", desc: "Systematic database snapshots with documented point-in-time recovery procedures." },
      { name: "Real-Time System Monitoring", desc: "Active alerting on API response anomalies, errors, and traffic spikes." },
    ],
  },
  {
    icon: RefreshCw,
    category: "Scalability & Clean Architecture",
    description: "Modular digital infrastructure built to expand smoothly as your company introduces new offerings.",
    standards: [
      { name: "Modular Component Architecture", desc: "Deploy new pages, services, or portal views without breaking existing functionality." },
      { name: "Standard REST & Webhook APIs", desc: "Connect smoothly with payment processors, CRMs, email services, and internal databases." },
      { name: "Zero Technical Debt", desc: "Thoroughly typed, documented codebases facilitating straightforward long-term evolution." },
    ],
  },
];

export default function TechnologiesContent() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// ENGINEERING STANDARDS"
          title={
            <>
              Disciplined standards.{" "}
              <span className="text-[#9B111E]">Measurable results.</span>
            </>
          }
          subtitle="We adhere to rigorous performance, security, and architectural benchmarks to ensure your digital infrastructure delivers enduring commercial value."
        />

        <section className="mx-auto max-w-7xl px-6 pb-24 space-y-12">
          {QUALITY_STANDARDS.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <GlassCard className="p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#9B111E]">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{cat.category}</h2>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">{cat.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.standards.map((t) => (
                      <div
                        key={t.name}
                        className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                      >
                        <h3 className="font-mono text-sm font-bold text-white mb-1.5 flex items-center justify-between">
                          <span>{t.name}</span>
                          <CheckCircle2 size={14} className="text-[#9B111E]" />
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">{t.desc}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </section>

        <CTASection
          title="Ready to elevate your technical standards?"
          subtitle="Let's build a fast, secure, and scalable digital presence tailored to your business."
        />
      </PageTransition>
    </PageWrapper>
  );
}
