"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import ProcessCard from "@/components/ProcessCard";
import PageWrapper from "@/components/ui/PageWrapper";
import { PHONE_NUMBERS, CONTACT_EMAIL } from "@/data/contact";

// Process Step content
const PROCESS_STEPS = [
  {
    step: 1,
    title: "Discover & Understand",
    description:
      "We dive deep into your business model, target audience, and operational goals to uncover friction points and define the technical strategy.",
  },
  {
    step: 2,
    title: "Plan & Strategize",
    description:
      "We map out the platform architecture, user flows, database structures, and milestone timelines that align with your commercial targets.",
  },
  {
    step: 3,
    title: "Design & Prototype",
    description:
      "We craft intuitive interfaces and interactive high-fidelity Figma prototypes with Inter typography and minimal layouts, validating the UX before code begins.",
  },
  {
    step: 4,
    title: "Build & Develop",
    description:
      "We build your platform using Next.js App Router, TypeScript, and clean modular code standards — engineered for sub-2s speed and zero template bloat.",
  },
  {
    step: 5,
    title: "Test & Refine",
    description:
      "We rigorously stress-test for cross-browser responsiveness, security compliance, Core Web Vitals, and search engine readiness.",
  },
  {
    step: 6,
    title: "Launch & Support",
    description:
      "We deploy to edge CDN infrastructure with zero downtime, provide analytics and documentation, and maintain continuous support as your business scales.",
  },
];

export default function ProcessContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      const containerTop = rect.top + scrollTop;
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      const startScroll = containerTop - viewportHeight * 0.4;
      const endScroll = containerTop + containerHeight - viewportHeight * 0.85;
      
      const progress = Math.max(0, Math.min(1, (scrollTop - startScroll) / (endScroll - startScroll)));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isStepActive = (step: number) => {
    const thresholds = [0.12, 0.28, 0.44, 0.60, 0.76, 0.88];
    return scrollProgress >= thresholds[step - 1];
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-zinc-100 flex flex-col font-sans overflow-hidden">
      
      {/* Background patterns */}
      <div className="fixed inset-0 bg-dot-pattern opacity-10 pointer-events-none z-0" />
      <div className="fixed inset-0 bg-grid-pattern opacity-10 pointer-events-none z-0" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#9B111E]/5 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-2/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#9B111E]/5 blur-[180px] rounded-full pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center pt-24 pb-16 z-10 px-4 md:px-8 border-b border-white/5">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#9B111E]/30 bg-[#9B111E]/10 text-[#9B111E] font-mono text-[10px] tracking-[0.25em] uppercase mb-8 shadow-[0_0_12px_rgba(155,17,30,0.2)] animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9B111E]" />
          // OUR PROCESS
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-extrabold tracking-tight text-center leading-[1] mb-6">
          A Disciplined Process.
          <br />
          <span className="text-[#9B111E]">
            Built for Outcomes.
          </span>
        </h1>

        <p className="max-w-xl text-center text-zinc-400 text-sm md:text-base leading-relaxed mb-12">
          We combine strategy, design, and modern software engineering to deliver digital experiences that drive measurable business results.
        </p>

        {/* Central Core Chip Visual */}
        <div className="relative w-full max-w-lg flex flex-col items-center">
          <div className="relative w-40 h-40 bg-zinc-950 border-2 border-[#9B111E]/40 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(155,17,30,0.2)] z-20 hover:border-[#9B111E] transition-all duration-500">
            <div className="w-[120px] h-[120px] border border-white/10 bg-gradient-to-br from-zinc-900 to-black rounded-xl flex flex-col items-center justify-center shadow-inner">
              <span className="font-mono text-white text-xs tracking-[0.25em] uppercase font-bold">ELIXIR</span>
              <div className="h-px w-10 bg-[#9B111E]/40 my-2" />
              <span className="font-mono text-[#9B111E] text-[10px] tracking-wider">PROCESS ENGINE</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.25em] text-zinc-500 uppercase">
            Scroll to follow the workflow
          </span>
          <div className="w-5 h-8 rounded-full border border-zinc-700 flex justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-[#9B111E] animate-bounce" />
          </div>
        </div>

      </section>

      {/* Process Steps Body */}
      <section
        ref={containerRef}
        className="relative py-28 px-4 md:px-8 max-w-5xl mx-auto w-full z-10"
      >
        {/* Dynamic Vertical Trace Bus */}
        <div className="absolute left-4 md:left-[80px] top-0 bottom-0 w-[40px] pointer-events-none z-0">
          <svg className="w-full h-full" fill="none">
            <line x1="18" y1="0" x2="18" y2="100%" stroke="#1f2430" strokeWidth="2" />
          </svg>

          <div
            className="absolute top-0 bottom-0 w-full overflow-hidden transition-all duration-200"
            style={{
              height: `${scrollProgress * 100}%`,
            }}
          >
            <svg className="w-full h-screen min-h-full" fill="none">
              <line
                x1="18"
                y1="0"
                x2="18"
                y2="100%"
                stroke="#9B111E"
                strokeWidth="2.5"
                style={{ filter: "drop-shadow(0 0 6px rgba(155, 17, 30, 0.8))" }}
              />
            </svg>
          </div>
        </div>

        {/* Process Cards Column */}
        <div className="pl-12 md:pl-[140px] space-y-20 relative">
          {PROCESS_STEPS.map((step) => {
            const active = isStepActive(step.step);

            return (
              <div key={step.step} className="relative">
                <ProcessCard
                  step={step.step}
                  title={step.title}
                  description={step.description}
                  isActive={active}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Direct Contact & CTA Block */}
      <section className="relative py-24 z-10 px-6 border-t border-white/10 bg-black">
        <div className="max-w-4xl mx-auto rounded-3xl border border-[#9B111E]/30 bg-zinc-950 p-8 sm:p-12 text-center">
          <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-3 font-semibold">
            // BEGIN YOUR PROJECT
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to build with Elixir Webs?
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Discuss your requirements directly with our founders and engineering team. We respond within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#9B111E] px-8 py-4 font-mono text-xs uppercase tracking-wider font-semibold text-white transition-all hover:bg-[#b81423] hover:shadow-[0_0_25px_rgba(155,17,30,0.5)]"
            >
              <span>START A CONVERSATION</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-4 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-white hover:text-white transition-colors"
            >
              <span>VIEW PORTFOLIO</span>
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-zinc-400">
            {PHONE_NUMBERS.map((p) => (
              <a key={p.number} href={p.tel} className="inline-flex items-center gap-1.5 hover:text-[#9B111E] transition-colors">
                <Phone size={11} className="text-[#9B111E]" />
                <span>{p.formatted}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
