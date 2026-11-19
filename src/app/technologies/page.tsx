"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ShieldCheck, Zap, Lock, Sparkles, CheckCircle2, RefreshCw } from "lucide-react";

const QUALITY_STANDARDS = [
  {
    icon: Zap,
    category: "Performance & Speed Guarantees",
    description: "Every digital system we deliver is engineered to load instantly and operate under heavy traffic.",
    standards: [
      { name: "Sub-2s Global Load Times", desc: "Optimised content delivery ensuring fast access for users worldwide." },
      { name: "99+ Lighthouse Ratings", desc: "Top-tier benchmarks across performance, accessibility, and SEO." },
      { name: "Zero-Lag User Interfaces", desc: "Smooth, fluid interactions that eliminate friction and bounce rates." },
    ],
  },
  {
    icon: Lock,
    category: "Security & Data Protection",
    description: "Enterprise-grade encryption and privacy controls to protect your business and client data.",
    standards: [
      { name: "Bank-Grade Encryption", desc: "End-to-end data encryption for stored information and in-transit requests." },
      { name: "Role-Based Access Control", desc: "Granular permissions ensuring staff and users only access what they should." },
      { name: "Proactive Security Patches", desc: "Continuous vulnerability monitoring and automated security updates." },
    ],
  },
  {
    icon: ShieldCheck,
    category: "Reliability & Uptime SLA",
    description: "Built for continuous availability so your business operations never stop.",
    standards: [
      { name: "99.99% Uptime Architecture", desc: "Redundant global hosting ensuring your sales funnel is always online." },
      { name: "Automated Daily Backups", desc: "Complete data snapshots stored securely with instant restore capabilities." },
      { name: "24/7 Monitoring & Alerting", desc: "Instant response protocols to resolve potential issues before users notice." },
    ],
  },
  {
    icon: RefreshCw,
    category: "Scalability & Future-Proofing",
    description: "Flexible digital infrastructure designed to grow effortlessly as your business expands.",
    standards: [
      { name: "Modular System Architecture", desc: "Add new features, pages, or integrations without breaking existing features." },
      { name: "Seamless Tool Integration", desc: "Connect with CRMs, payment processors, and marketing tools with ease." },
      { name: "Zero Technical Debt", desc: "Clean, documented standards ensuring straightforward long-term maintenance." },
    ],
  },
];

export default function TechnologiesPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// OUR QUALITY STANDARDS"
          title={
            <>
              Uncompromising standards.{" "}
              <span className="text-zinc-400">Measurable results.</span>
            </>
          }
          subtitle="We adhere to rigorous quality, security, and performance benchmarks to ensure your digital infrastructure delivers maximum business value."
        />

        <section className="mx-auto max-w-7xl px-6 pb-24 space-y-16">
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
                      <p className="text-xs font-mono text-zinc-400">{cat.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.standards.map((t) => (
                      <div
                        key={t.name}
                        className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                      >
                        <h3 className="font-mono text-sm font-bold text-white mb-1 flex items-center justify-between">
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
          title="Ready to upgrade your digital standards?"
          subtitle="Let's build a fast, secure, and scalable digital presence tailored for your business."
        />
      </PageTransition>
    </PageWrapper>
  );
}
