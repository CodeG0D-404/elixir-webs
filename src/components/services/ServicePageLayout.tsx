"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Clock, DollarSign } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageHero from "@/components/ui/PageHero";
import PageWrapper from "@/components/ui/PageWrapper";
import PageTransition from "@/components/ui/PageTransition";
import { ServiceData, SERVICES_LIST } from "@/data/services";

interface ServicePageLayoutProps {
  data: ServiceData;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export default function ServicePageLayout({ data }: ServicePageLayoutProps) {
  const relatedServices = SERVICES_LIST.filter((s) => s.id !== data.id).slice(0, 3);

  return (
    <PageWrapper>
      <PageTransition>
        {/* Hero */}
        <PageHero
          badge={data.badge}
          title={data.title}
          subtitle={data.subtitle}
          align="center"
        />

        {/* Divider */}
        <div className="mx-auto max-w-7xl px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>

        {/* Overview */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-lg text-zinc-400 leading-relaxed">{data.description}</p>
          </div>

          {/* Meta chips */}
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/5 bg-white/[0.03] px-5 py-2.5">
              <Clock size={14} className="text-zinc-500" />
              <span className="text-sm text-zinc-400">{data.timeline}</span>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/5 bg-white/[0.03] px-5 py-2.5">
              <DollarSign size={14} className="text-zinc-500" />
              <span className="text-sm text-zinc-400">Starting at {data.startingPrice}</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-12 text-center"
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
                // What&apos;s included
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                What we deliver for your business
              </h2>
            </motion.div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
              >
                <GlassCard hover className="h-full p-6">
                  <div className="mb-3 h-1 w-8 rounded-full bg-[#9B111E]" />
                  <h3 className="mb-2 font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="relative border-t border-white/5 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
                // How we work
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                Our process for this engagement
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {data.processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                >
                  <GlassCard className="relative h-full p-6">
                    <span className="mb-4 block font-mono text-5xl font-black text-white/5">
                      {String(step.step).padStart(2, "0")}
                    </span>
                    <h3 className="mb-2 font-semibold text-white">{step.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{step.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables + Why It Matters */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Deliverables */}
            <GlassCard className="p-8">
              <h3 className="mb-6 font-semibold text-white text-lg">What you&apos;ll receive</h3>
              <ul className="space-y-3">
                {data.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#9B111E]" />
                    <span className="text-sm text-zinc-400">{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            {/* Why it matters */}
            <GlassCard className="p-8 flex flex-col justify-between">
              <div>
                <h3 className="mb-6 font-semibold text-white text-lg">Why this matters for your business</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  Every decision we make is guided by one question: does this help your business grow? We don&apos;t
                  build for technology&apos;s sake — we build for outcomes. More customers, more revenue, less wasted
                  time, and a digital presence you&apos;re proud to send people to.
                </p>
                <ul className="space-y-3">
                  {[
                    "Measurable business results, not vanity metrics",
                    "Clear communication throughout every project",
                    "Delivered on time, on scope, and on budget",
                    "A partner invested in your long-term growth",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#9B111E]" />
                      <span className="text-sm text-zinc-400">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-white/5">
                <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-600 uppercase">Timeline: </span>
                <span className="text-sm text-zinc-400">{data.timeline}</span>
                <span className="mx-3 text-zinc-700">·</span>
                <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-600 uppercase">Investment: </span>
                <span className="text-sm text-zinc-400">{data.startingPrice}</span>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Related Services */}
        <section className="border-t border-white/5 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 text-center">
              <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
                // Also available
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white">Related services</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {relatedServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <Link href={service.href}>
                    <GlassCard hover className="group p-6">
                      <h3 className="mb-1 font-semibold text-white">{service.title}</h3>
                      <p className="mb-4 text-sm text-zinc-500">{service.desc}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors group-hover:text-white">
                        Learn more <ArrowRight size={12} />
                      </span>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection
          title={`Ready to start your ${data.id.replace(/-/g, " ")} project?`}
          subtitle="Let's talk through your requirements and put together a plan that fits your goals and timeline."
        />
      </PageTransition>
    </PageWrapper>
  );
}
