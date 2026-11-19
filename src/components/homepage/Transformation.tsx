"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Transformation() {
  const [activeTab, setActiveTab] = useState<"performance" | "design" | "longevity">("performance");

  const comparisonData = {
    performance: {
      metric: "PAGE LOAD VELOCITY",
      statusQuoTitle: "WordPress / Generic Template",
      statusQuoLines: [
        "PageSpeed Index: 45 - 65",
        "Load Time: 3.5s - 5.2s",
        "Render Path: Blocked by heavy plugins",
        "SEO Vitals: High cumulative layout shift (CLS)",
      ],
      elixirTitle: "Bespoke Next.js Architecture",
      elixirLines: [
        "PageSpeed Index: 98 - 100",
        "Load Time: Sub-100ms initial response",
        "Render Path: Static generation & edge-compiled routing",
        "SEO Vitals: Flawless mobile & Core Web Vitals score",
      ],
      ratio: "10x",
      improvement: "FASTER LOAD TIME",
    },
    design: {
      metric: "BRAND IDENTITY & MOTION",
      statusQuoTitle: "Off-the-shelf Site Builders",
      statusQuoLines: [
        "Visuals: Rigid grids, cookie-cutter UI layout",
        "Interactions: Clunky, heavy third-party plugins",
        "Responsiveness: Unpredictable mobile wrap bugs",
        "Customizability: Hardcoded restrictions, source code bloat",
      ],
      elixirTitle: "Tailored Engineering System",
      elixirLines: [
        "Visuals: Premium, pixel-perfect minimal layouts",
        "Interactions: Sub-atomic Framer Motion & WebGL animations",
        "Responsiveness: Dynamic fluid layout grid engine",
        "Customizability: Infinite expansion, modular API-first structure",
      ],
      ratio: "0%",
      improvement: "ZERO TEMPLATE LIMITS",
    },
    longevity: {
      metric: "SCALABILITY & SECURITY",
      statusQuoTitle: "Traditional Agency Maintenance",
      statusQuoLines: [
        "Updates: Fragmented third-party plugin version issues",
        "Security: Vulnerable database-driven CMS layers",
        "Support: Reactive emails and slow ticket systems",
        "AI Integration: Relies on heavy wrappers with no data safety",
      ],
      elixirTitle: "Continuous Engineering Partnership",
      elixirLines: [
        "Updates: Automated CI/CD pipeline deployment",
        "Security: Static HTML generation, serverless endpoints",
        "Support: Direct Slack channel connection and rapid engineering SLA",
        "AI Integration: Native LLM custom connections & secure workflows",
      ],
      ratio: "100%",
      improvement: "SECURE & SECURED INITIATIVES",
    },
  };

  const current = comparisonData[activeTab];

  return (
    <section className="relative py-32 border-t border-white/5 bg-black overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-ruby-red/5 blur-[180px] pointer-events-none" />

      <div className="container-elixir relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-6">
              // 03. THE_TRANSFORMATION
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight uppercase">
              The Elixir Standard.
            </h2>
            <p className="mt-6 text-zinc-400 leading-relaxed">
              We replace sluggish frameworks and templates with highly specialized, custom engineered architectures 
              focused entirely on speed, identity, and business transformation.
            </p>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex gap-2 p-1.5 rounded-lg bg-zinc-950 border border-white/5 self-start font-mono text-xs">
            {(["performance", "design", "longevity"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  px-4 py-2 rounded-md transition-all uppercase cursor-pointer
                  ${
                    activeTab === tab
                      ? "bg-[#9B111E] text-white shadow-lg"
                      : "text-zinc-400 hover:text-white"
                  }
                `}
              >
                {tab}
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
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-2xl border border-white/5 bg-zinc-950/20 p-8 flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                // THE INDUSTRY DEFAULT
              </span>
              <h3 className="text-2xl font-bold text-zinc-400 mt-4 mb-8">
                {current.statusQuoTitle}
              </h3>
              
              <ul className="space-y-4">
                {current.statusQuoLines.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-500 font-mono">
                    <span className="text-zinc-700 mt-1 select-none">✕</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-12 pt-6 border-t border-white/5 font-mono text-xs text-zinc-600">
              RESULT: ACCUMULATED TECH DEBT
            </div>
          </motion.div>

          {/* Center Connector (Stats Banner) */}
          <div className="lg:col-span-2 flex flex-col justify-center items-center py-8 lg:py-0 bg-zinc-950/40 rounded-2xl border border-white/5 lg:border-none lg:bg-transparent">
            <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">// OUTCOME</span>
            <div className="text-5xl lg:text-6xl font-black text-white tracking-tight my-2 font-mono text-glow-ruby">
              {current.ratio}
            </div>
            <span className="font-mono text-[10px] tracking-wider text-ruby-red uppercase text-center font-bold px-2">
              {current.improvement}
            </span>
          </div>

          {/* Right Panel: The Elixir Standard */}
          <motion.div
            key={`elixir-${activeTab}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="
              lg:col-span-5
              rounded-2xl
              border
              border-[#9B111E]/40
              bg-zinc-950/60
              p-8
              flex
              flex-col
              justify-between
              shadow-[0_0_35px_rgba(155,17,30,0.06)]
              relative
            "
          >
            {/* Top right corner tech detail */}
            <div className="absolute top-0 right-0 w-12 h-[1px] bg-[#9B111E] shadow-[0_0_8px_#9B111E]" />
            <div className="absolute top-0 right-0 w-[1px] h-12 bg-[#9B111E] shadow-[0_0_8px_#9B111E]" />

            <div>
              <span className="font-mono text-[10px] tracking-widest text-[#9B111E] uppercase font-bold flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E] animate-pulse" />
                // ELIXIR ARCHITECTURE
              </span>
              <h3 className="text-2xl font-bold text-white mt-4 mb-8">
                {current.elixirTitle}
              </h3>
              
              <ul className="space-y-4">
                {current.elixirLines.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-200">
                    <span className="text-[#9B111E] mt-1 font-bold select-none">✓</span>
                    <span className="font-medium">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-12 pt-6 border-t border-white/5 font-mono text-xs text-[#9B111E] font-bold">
              [ STATUS: MAXIMUM EFFICIENCY READY ]
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
