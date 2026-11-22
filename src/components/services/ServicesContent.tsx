"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Globe, Layout, Layers, Cpu, Palette, Shield, TrendingUp, Sparkles, ShoppingBag } from "lucide-react";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { SERVICES_DATA } from "@/data/services";

const iconsMap: Record<string, any> = {
  "website-development": Globe,
  "web-applications": Layout,
  "saas-development": Layers,
  "ai-automation": Cpu,
  "ui-ux-design": Palette,
  "seo-growth": TrendingUp,
  "brand-identity": Sparkles,
  "ecommerce": ShoppingBag,
  "maintenance-support": Shield,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export default function ServicesContent() {
  const servicesList = Object.values(SERVICES_DATA);

  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// WHAT WE DO"
          title={
            <>
              Digital engineering services{" "}
              <span className="text-[#9B111E]">built for business growth.</span>
            </>
          }
          subtitle="From high-performance websites and custom software platforms to AI automations and brand strategy — we deliver solutions that drive measurable business outcomes."
        />

        <div className="mx-auto max-w-7xl px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service, i) => {
              const Icon = iconsMap[service.id] || Globe;

              return (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                >
                  <Link href={`/services/${service.id}`}>
                    <GlassCard hover className="group flex h-full flex-col justify-between p-8">
                      <div>
                        <div className="mb-6 flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-colors group-hover:border-[#9B111E] group-hover:text-[#9B111E]">
                            <Icon size={22} />
                          </div>
                          <span className="font-mono text-xs text-zinc-400">
                            {service.startingPrice}
                          </span>
                        </div>

                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#9B111E] uppercase font-semibold">
                          {service.badge}
                        </span>

                        <h2 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-zinc-100">
                          {service.id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                          {service.subtitle}
                        </p>

                        <ul className="mt-6 space-y-2 border-t border-white/5 pt-6">
                          {service.features.slice(0, 3).map((f) => (
                            <li key={f.title} className="flex items-center gap-2 text-xs text-zinc-400">
                              <span className="h-1 w-1 rounded-full bg-[#9B111E]" />
                              <span>{f.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 flex items-center gap-2 text-xs font-mono tracking-wider text-zinc-400 transition-colors group-hover:text-[#9B111E]">
                        <span>EXPLORE SERVICE</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        <CTASection
          title="Not sure which service fits your business?"
          subtitle="Speak directly with our team. We'll examine your objectives and recommend the most effective technical path."
        />
      </PageTransition>
    </PageWrapper>
  );
}
