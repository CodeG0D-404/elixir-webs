"use client";

import { motion } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import {
  Building2,
  CreditCard,
  HeartPulse,
  ShoppingBag,
  Cpu,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const INDUSTRIES = [
  {
    icon: CreditCard,
    name: "Fintech & Financial Services",
    tagline: "High-trust digital platforms, compliant customer portals & secure transaction handling.",
    points: [
      "Enterprise security and data privacy standards",
      "Real-time transaction & portfolio visualization dashboards",
      "Seamless payment gateway & banking API integrations",
    ],
  },
  {
    icon: Cpu,
    name: "Technology & Software Ventures",
    tagline: "User-friendly interfaces for complex SaaS platforms and automated business workflows.",
    points: [
      "Intuitive dashboards for automated decision engines",
      "Multi-tenant architectures with automated billing",
      "Automated lead capture & intelligent response systems",
    ],
  },
  {
    icon: HeartPulse,
    name: "Healthcare & Professional Services",
    tagline: "Client booking portals, appointment automation & trusted digital communication.",
    points: [
      "Compliant data protection & privacy safeguards",
      "Automated client intake & appointment scheduling",
      "Fast, accessible mobile interfaces for users on any device",
    ],
  },
  {
    icon: ShoppingBag,
    name: "E-Commerce & Modern Brands",
    tagline: "High-conversion online stores engineered to increase checkout completions & retain buyers.",
    points: [
      "Frictionless checkout experience reducing abandoned carts",
      "Responsive product catalogs & fast client-side navigation",
      "Sub-2s global load speeds lowering mobile bounce rates",
    ],
  },
  {
    icon: Building2,
    name: "Real Estate & Commercial Logistics",
    tagline: "High-intent property search portals, lead routing & client operations management.",
    points: [
      "Automated lead capture & immediate dispatch notifications",
      "Clean listing galleries & interactive filtering",
      "Client portals for document management & contracts",
    ],
  },
  {
    icon: GraduationCap,
    name: "Education & Corporate Training",
    tagline: "Engaging learning portals, course management & student progress tracking.",
    points: [
      "User dashboards with automated progress tracking",
      "Seamless video delivery & course access controls",
      "Interactive assessment & credential generation",
    ],
  },
];

export default function IndustriesContent() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// DOMAIN EXPERTISE"
          title={
            <>
              Tailored solutions for{" "}
              <span className="text-[#9B111E]">growing business sectors.</span>
            </>
          }
          subtitle="We analyze the unique operational, compliance, and buyer demands of your industry to engineer digital systems that deliver a true competitive edge."
        />

        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <motion.div
                  key={ind.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard hover className="p-8 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#9B111E] mb-6">
                        <Icon size={24} />
                      </div>

                      <h2 className="text-xl font-bold text-white mb-2">{ind.name}</h2>
                      <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                        {ind.tagline}
                      </p>
                    </div>

                    <ul className="space-y-2.5 border-t border-white/5 pt-6">
                      {ind.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E] mt-1 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        <CTASection
          title="Looking for a tailored industry solution?"
          subtitle="Our engineering and growth principles apply across high-growth sectors. Let's discuss your requirements."
        />
      </PageTransition>
    </PageWrapper>
  );
}
