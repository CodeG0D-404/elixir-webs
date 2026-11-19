"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { Zap, ShieldCheck, Cpu, Target } from "lucide-react";

const VALUES = [
  {
    icon: Zap,
    title: "Performance First",
    desc: "Speed is a core business feature. Fast digital experiences build instant trust, improve conversion rates, and keep visitors from jumping to competitors.",
  },
  {
    icon: Target,
    title: "Craft & Standards",
    desc: "No fragile templates or restrictive page builders. Every experience is custom-crafted to reflect your brand's unique value and scale with your business.",
  },
  {
    icon: Cpu,
    title: "Outcomes over Hype",
    desc: "We focus on digital solutions and automation that generate measurable revenue and operational efficiency — not gimmick trends.",
  },
  {
    icon: ShieldCheck,
    title: "True Partnership",
    desc: "We operate as an extension of your team. Clear communication, transparent milestones, and long-term ownership of your digital success.",
  },
];

const STATS = [
  { value: "99+", label: "Avg. PageSpeed Score" },
  { value: "100%", label: "Client Outcome Focus" },
  { value: "Sub-2s", label: "Page Load Speed" },
  { value: "24/7", label: "System Reliability" },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// ABOUT ELIXIR WEBS"
          title={
            <>
              Engineered for companies that{" "}
              <span className="text-zinc-400">refuse to compromise.</span>
            </>
          }
          subtitle="We are a premium digital studio. We partner with ambitious founders and business leaders to design, build, and scale digital experiences that drive real growth."
        />

        {/* Narrative / Vision section */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <GlassCard className="p-8 md:p-12">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-4">
                // PHILOSOPHY
              </span>
              <h2 className="text-3xl font-bold text-white mb-6 leading-tight">
                The internet is cluttered with template agencies. We built a studio focused on outcomes.
              </h2>
              <div className="space-y-4 text-zinc-400 text-sm leading-relaxed">
                <p>
                  Most traditional web agencies rely on bloated theme templates, slow page builders, and offshore handoffs. The result? Slow, generic websites that break under scale and degrade client trust.
                </p>
                <p>
                  At Elixir Webs, we treat digital products like precision growth drivers. Every digital presence we deploy is custom-crafted to convert visitors, streamline business operations, and position your brand as a market leader.
                </p>
              </div>
            </GlassCard>

            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard className="p-6 text-center">
                    <span className="block font-mono text-3xl font-black text-white md:text-4xl">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-xs text-zinc-500 uppercase tracking-wider font-mono">
                      {stat.label}
                    </span>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mx-auto max-w-7xl px-6 py-20 border-t border-white/5">
          <div className="text-center mb-16">
            <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase block mb-3">
              // PRINCIPLES
            </span>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              How we drive business growth
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard hover className="p-8 h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E]">
                        <Icon size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-white">{val.title}</h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{val.desc}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        <CTASection
          title="Ready to elevate your digital presence?"
          subtitle="Explore our services or contact us directly to discuss your business goals."
        />
      </PageTransition>
    </PageWrapper>
  );
}
