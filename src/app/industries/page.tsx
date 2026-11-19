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
    tagline: "High-trust digital platforms, compliant customer management & instant operations.",
    points: [
      "Bank-grade security and data compliance protocols",
      "Real-time transaction & portfolio visualization",
      "Seamless payment gateway & banking integrations",
    ],
  },
  {
    icon: Cpu,
    name: "AI & Innovation Labs",
    tagline: "User-friendly interfaces for complex AI models and automated business workflows.",
    points: [
      "Intuitive dashboards for automated decision engines",
      "Streamlined data processing & intelligence reporting",
      "Automated lead capture & intelligent response systems",
    ],
  },
  {
    icon: HeartPulse,
    name: "Healthcare & Medical",
    tagline: "Patient booking portals, appointment automation & trusted digital communication.",
    points: [
      "Compliant data protection & privacy standards",
      "Automated patient intake & appointment scheduling",
      "Fast, accessible mobile interfaces for patients",
    ],
  },
  {
    icon: ShoppingBag,
    name: "E-Commerce & Brands",
    tagline: "High-conversion online stores engineered to increase order values & retain customers.",
    points: [
      "Frictionless checkout experience to reduce abandoned carts",
      "Interactive product showcases & custom visualizers",
      "Instant global load speeds to lower drop-off rates",
    ],
  },
  {
    icon: Building2,
    name: "Real Estate & Property",
    tagline: "High-intent property search portals, lead routing & client management platforms.",
    points: [
      "Automated lead capture & immediate broker notifications",
      "High-resolution listing galleries & interactive search",
      "Client portals for document management & contracts",
    ],
  },
  {
    icon: GraduationCap,
    name: "Education & E-Learning",
    tagline: "Engaging learning portals, course management & student progress tracking.",
    points: [
      "Student dashboards with automated progress tracking",
      "Seamless video delivery & course access controls",
      "Interactive assessment & certificate generation",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// DOMAIN EXPERTISE"
          title={
            <>
              Tailored solutions for{" "}
              <span className="text-zinc-400">high-growth sectors.</span>
            </>
          }
          subtitle="We deep-dive into the unique operational, compliance, and buyer demands of your industry to build digital systems that outpace competition."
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

                    <ul className="space-y-2 border-t border-white/5 pt-6">
                      {ind.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-zinc-400">
                          <Sparkles size={12} className="mt-0.5 shrink-0 text-[#9B111E]" />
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
          title="Don't see your specific industry listed?"
          subtitle="Our core growth principles apply across every business domain. Let's discuss your project requirements."
        />
      </PageTransition>
    </PageWrapper>
  );
}
