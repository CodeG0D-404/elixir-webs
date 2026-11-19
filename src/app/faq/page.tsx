"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How does Elixir Webs differ from a traditional web agency?",
    a: "Traditional agencies often rely on bloated WordPress templates, offshore outsourcing, and slow page builders. We operate as an engineering studio. Every site and product we build is engineered from scratch using Next.js, React, and TypeScript with sub-2s load times, 100% custom code, and direct access to senior developers.",
  },
  {
    q: "What is your typical project timeline?",
    a: "Growth websites typically take 4 to 6 weeks from kick-off to launch. Complex web applications and SaaS platforms take 8 to 16 weeks depending on scoping complexity. We work in bi-weekly sprint iterations with live staging links throughout.",
  },
  {
    q: "Do I retain full ownership of the source code and assets?",
    a: "Yes. Upon project completion and final invoice settlement, 100% of intellectual property, repository rights, Figma designs, and cloud infrastructure access are transferred to your company with zero lock-in.",
  },
  {
    q: "Can you work with our existing backend or API infrastructure?",
    a: "Absolutely. We routinely integrate with legacy REST APIs, GraphQL endpoints, microservices, and third-party platforms like Stripe, Plaid, Salesforce, or custom database architectures.",
  },
  {
    q: "How do you guarantee sub-100ms response times and Lighthouse performance?",
    a: "We achieve peak performance through strict architectural standards: Next.js Server Components, Edge CDN deployment, automated image optimization, zero-runtime CSS, and eliminating heavy render-blocking dependencies.",
  },
  {
    q: "What happens after our site or application is launched?",
    a: "Every project includes 30 to 60 days of complimentary post-launch support and warranty. Following that, we offer monthly retainer plans for continuous security updates, performance monitoring, and feature iteration.",
  },
  {
    q: "How do we get started on a project?",
    a: "Submit a request through our Contact page or schedule a discovery call. We'll examine your objectives, provide a fixed-scope proposal within 24 hours, and can begin onboarding within 5 business days.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// KNOWLEDGE BASE"
          title={
            <>
              Frequently asked{" "}
              <span className="text-zinc-400">questions.</span>
            </>
          }
          subtitle="Everything you need to know about working with Elixir Webs, our engineering standards, timelines, and ownership."
        />

        <section className="mx-auto max-w-4xl px-6 pb-24 space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <GlassCard
                key={faq.q}
                className="overflow-hidden transition-colors border-white/5"
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-[#9B111E] shrink-0" />
                    <span className="font-semibold text-white text-base md:text-lg">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-zinc-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-white" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 text-sm text-zinc-400 leading-relaxed border-t border-white/5 mt-2 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            );
          })}
        </section>

        <CTASection
          title="Have a question that isn't answered here?"
          subtitle="Send us a message and our engineering team will get back to you within 24 hours."
        />
      </PageTransition>
    </PageWrapper>
  );
}
