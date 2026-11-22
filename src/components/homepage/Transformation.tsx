"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

export default function Transformation() {
  const [activeTab, setActiveTab] = useState<"performance" | "design" | "longevity">("performance");

  const comparisonData = {
    performance: {
      metric: "LOAD VELOCITY & CORE WEB VITALS",
      statusQuoTitle: "Generic Agency / WordPress Setup",
      statusQuoLines: [
        "Page load times averaging 3.5s to 5.5s on mobile",
        "Bloated third-party scripts and redundant CSS",
        "Poor Core Web Vitals hurting Google organic rankings",
        "Higher bounce rates due to sluggish interface feedback",
      ],
      elixirTitle: "Elixir Webs Custom Next.js Architecture",
      elixirLines: [
        "Sub-2s page loads compiled directly for global edge delivery",
        "Clean, typed code with zero unnecessary script dependencies",
        "Optimized Core Web Vitals built for top search visibility",
        "Instant user interactions that keep prospective clients engaged",
      ],
      ratio: "3x+",
      improvement: "FASTER PAGE LOAD VELOCITY",
    },
    design: {
      metric: "BRAND IDENTITY & USER EXPERIENCE",
      statusQuoTitle: "Off-the-Shelf Theme Builders",
      statusQuoLines: [
        "Cookie-cutter layouts that blend in with every competitor",
        "Clunky mobile responsiveness and awkward text wrapping",
        "Generic stock aesthetics with no brand authority",
        "Inflexible layout structures that restrict custom features",
      ],
      elixirTitle: "Tailored Brand & Interface Craft",
      elixirLines: [
        "Bespoke visual identity designed for modern trust and prestige",
        "Flawless responsive layouts perfected for mobile, tablet, and desktop",
        "Intentional typography and generous whitespace (Linear/Stripe aesthetic)",
        "Modular UI design system ready for long-term product expansion",
      ],
      ratio: "100%",
      improvement: "CUSTOM-CRAFTED DESIGN",
    },
    longevity: {
      metric: "INFRASTRUCTURE & PARTNERSHIP",
      statusQuoTitle: "Traditional Agency Maintenance",
      statusQuoLines: [
        "Opaque maintenance packages with slow email ticket queues",
        "Fragile plugin stacks vulnerable to security exploits",
        "Handoff to junior staff with no technical oversight",
        "Vendor lock-in with proprietary or poorly documented setups",
      ],
      elixirTitle: "Disciplined Founder-Led Partnership",
      elixirLines: [
        "Direct communication with founders and senior practitioners",
        "Enterprise-grade security with modern static & serverless stacks",
        "Continuous performance monitoring and proactive improvements",
        "Full source code and repository ownership transferred to you",
      ],
      ratio: "0%",
      improvement: "VENDOR LOCK-IN",
    },
  };

  const current = comparisonData[activeTab];

  return (
    <section className="relative py-28 lg:py-32 border-t border-white/5 bg-black overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#9B111E]/5 blur-[180px] pointer-events-none" />

      <div className="container-elixir relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-4 font-semibold">
              // 03. THE ELIXIR DIFFERENCE
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              The Elixir standard versus conventional agencies.
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
              We replace slow, generic website templates with high-performance digital systems
              engineered for speed, credibility, and real business outcomes.
            </p>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-zinc-950 border border-white/10 self-start font-mono text-xs">
            {(
              [
                ["performance", "Speed & Performance"],
                ["design", "Brand & UX Craft"],
                ["longevity", "Reliability & Support"],
              ] as const
            ).map(([tabKey, tabLabel]) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`
                  px-4 py-2.5 rounded-lg transition-all uppercase cursor-pointer
                  ${
                    activeTab === tabKey
                      ? "bg-[#9B111E] text-white shadow-lg font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }
                `}
              >
                {tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-Side Comparison Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: The Status Quo */}
          <motion.div
            key={`quo-${activeTab}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-950/40 p-8 flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase block mb-2">
                // CONVENTIONAL APPROACH
              </span>
              <h3 className="text-2xl font-bold text-zinc-300 mb-6">
                {current.statusQuoTitle}
              </h3>
              
              <ul className="space-y-4">
                {current.statusQuoLines.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-400">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-950/40 text-red-400 text-xs mt-0.5">
                      <X size={12} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-10 pt-4 border-t border-white/5 font-mono text-xs text-zinc-500">
              OUTCOME: FRAGILE CODE & ACCUMULATED TECH DEBT
            </div>
          </motion.div>

          {/* Center Connector (Stats Banner) */}
          <div className="lg:col-span-2 flex flex-col justify-center items-center py-6 lg:py-0 bg-zinc-950/40 rounded-2xl border border-white/5 lg:border-none lg:bg-transparent">
            <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">// ADVANTAGE</span>
            <div className="text-4xl lg:text-5xl font-black text-white tracking-tight my-2 font-mono text-[#9B111E]">
              {current.ratio}
            </div>
            <span className="font-mono text-[10px] tracking-wider text-zinc-300 uppercase text-center font-bold px-2">
              {current.improvement}
            </span>
          </div>

          {/* Right Panel: The Elixir Standard */}
          <motion.div
            key={`elixir-${activeTab}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="
              lg:col-span-5
              rounded-2xl
              border
              border-[#9B111E]/50
              bg-zinc-950/80
              p-8
              flex
              flex-col
              justify-between
              shadow-[0_0_40px_rgba(155,17,30,0.08)]
              relative
            "
          >
            {/* Top right corner accent */}
            <div className="absolute top-0 right-0 w-12 h-[2px] bg-[#9B111E]" />
            <div className="absolute top-0 right-0 w-[2px] h-12 bg-[#9B111E]" />

            <div>
              <span className="font-mono text-[10px] tracking-widest text-[#9B111E] uppercase font-bold flex items-center gap-2 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E] animate-pulse" />
                // THE ELIXIR WEBS STANDARD
              </span>
              <h3 className="text-2xl font-bold text-white mb-6">
                {current.elixirTitle}
              </h3>
              
              <ul className="space-y-4">
                {current.elixirLines.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-200">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9B111E]/20 text-[#9B111E] text-xs mt-0.5">
                      <Check size={12} />
                    </span>
                    <span className="font-medium">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-10 pt-4 border-t border-white/10 font-mono text-xs text-[#9B111E] font-semibold flex items-center justify-between">
              <span>STATUS: PRODUCTION-READY ARCHITECTURE</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
