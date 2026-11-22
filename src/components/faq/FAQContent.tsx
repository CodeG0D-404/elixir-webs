"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { ChevronDown, HelpCircle, Phone, Mail } from "lucide-react";
import { PHONE_NUMBERS, CONTACT_EMAIL } from "@/data/contact";

const FAQS = [
  {
    q: "How does Elixir Webs differ from traditional digital agencies?",
    a: "Traditional agencies often rely on bloated WordPress templates, heavy page builders, and disconnected project managers. Elixir Webs operates as a modern digital studio led directly by our founders. Every project is custom-engineered using Next.js, React, and TypeScript with sub-2s load times, clean code, and direct access to senior practitioners.",
  },
  {
    q: "What is your typical project timeline?",
    a: "Custom corporate websites typically launch within 3 to 6 weeks from discovery kickoff. Custom web applications, portals, and SaaS platforms generally take 6 to 14 weeks depending on the technical scope. We deliver in bi-weekly milestones with live staging environments throughout.",
  },
  {
    q: "Do we retain full ownership of our code, assets, and infrastructure?",
    a: "Yes, completely. Upon final milestone completion, 100% of source code, Git repository rights, Figma designs, and cloud infrastructure access are transferred to your company with zero vendor lock-in.",
  },
  {
    q: "Can you integrate with our existing tools, databases, or APIs?",
    a: "Absolutely. We routinely integrate with existing REST APIs, GraphQL services, databases (PostgreSQL, MySQL, MongoDB), payment gateways, CRMs, and third-party SaaS services.",
  },
  {
    q: "How do you achieve sub-2s load speeds and 95+ Core Web Vitals?",
    a: "Through disciplined architectural standards: Next.js server components, edge CDN routing, zero unnecessary client-side JavaScript, optimized typography loading, and eliminating render-blocking plugins.",
  },
  {
    q: "What happens after our website or application is launched?",
    a: "Every project includes a 30-day post-launch warranty and technical support period. After launch, we offer ongoing maintenance and support retainers covering security updates, uptime monitoring, and continuous feature enhancements.",
  },
  {
    q: "How do we get started on a project?",
    a: "Contact us via our inquiry form or call any of our three direct phone lines. We will schedule a technical discovery conversation to evaluate your project scope and provide a structured proposal within 24 to 48 hours.",
  },
];

export default function FAQContent() {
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
              <span className="text-[#9B111E]">questions.</span>
            </>
          }
          subtitle="Everything you need to know about working with Elixir Webs: our engineering standards, timelines, founder engagement, and project ownership."
        />

        <section className="mx-auto max-w-4xl px-6 pb-20 space-y-4">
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
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 text-sm text-zinc-300 leading-relaxed border-t border-white/5 mt-2 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            );
          })}
        </section>

        {/* Direct Call Banner */}
        <section className="mx-auto max-w-4xl px-6 pb-20">
          <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 backdrop-blur-md">
            <div>
              <span className="font-mono text-xs text-[#9B111E] uppercase tracking-wider block mb-1 font-semibold">
                // DIRECT INQUIRIES
              </span>
              <h3 className="text-xl font-bold text-white">Have a question not listed here?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">Speak directly with our team on our direct lines or via email.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {PHONE_NUMBERS.map((p) => (
                <a
                  key={p.number}
                  href={p.tel}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-zinc-300 hover:border-[#9B111E] hover:text-white transition-colors"
                >
                  <Phone size={11} className="text-[#9B111E]" />
                  <span>{p.formatted}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to discuss your project?"
          subtitle="Send us a message and our team will get back to you within 24 hours."
        />
      </PageTransition>
    </PageWrapper>
  );
}
