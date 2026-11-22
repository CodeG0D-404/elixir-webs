"use client";

import { motion } from "framer-motion";
import HeroCanvas from "../hero3d/HeroCanvas";
import HeroVisual from "../hero3d/HeroVisual";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Zap, Sparkles, CheckCircle2 } from "lucide-react";

export default function HeroV2() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#05070B] text-white flex flex-col justify-between pt-24 lg:pt-28">
      {/* Background Grids & Dark Ambient Lighting */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none z-0" />
      <div className="hero-grid-fade z-0" />

      {/* 3D Dynamic Background Particle Scene */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
        <HeroCanvas />
      </div>

      {/* Central Ruby Red Ambient Aura */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-[#9B111E]/10 blur-[180px] pointer-events-none z-0" />

      {/* Main Container Content */}
      <div className="container-elixir relative z-10 flex-1 flex flex-col justify-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center w-full">

          {/* ── Left Column: Editorial Technical Text & CTAs ── */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
            
            {/* Studio Identity Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-zinc-950/80 backdrop-blur-md mb-6 w-fit shadow-2xl"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9B111E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9B111E]" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-300 uppercase font-semibold">
                ELIXIR WEBS // MODERN DIGITAL STUDIO
              </span>
            </motion.div>

            {/* High-Impact Clear Headline answering Who & What */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight leading-[1.02] select-none font-sans"
            >
              HIGH-PERFORMANCE WEBSITES &{" "}
              <span className="text-[#9B111E] text-glow-ruby relative">
                DIGITAL PLATFORMS
              </span>{" "}
              BUILT FOR BUSINESS GROWTH.
            </motion.h1>

            {/* Subheadline answering Who We Help & Why Contact Us */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-base sm:text-lg text-zinc-300 font-normal leading-relaxed"
            >
              We partner with founders, growing businesses, and established companies to design,
              engineer, and scale custom websites, web applications, SaaS platforms, and business automation.
              No bloated templates, no junior handoffs — just precision engineering and measurable outcomes.
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="
                  group relative inline-flex items-center gap-2.5
                  px-8 py-4
                  bg-[#9B111E]
                  text-white
                  text-sm
                  font-semibold
                  tracking-wider
                  uppercase
                  rounded-xl
                  transition-all
                  duration-300
                  hover:bg-[#b81423]
                  hover:shadow-[0_0_35px_rgba(155,17,30,0.55)]
                  active:scale-[0.98]
                  cursor-pointer
                  overflow-hidden
                "
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/portfolio"
                className="
                  inline-flex items-center gap-2
                  px-7 py-4
                  border border-white/15
                  bg-zinc-950/40
                  backdrop-blur-md
                  rounded-xl
                  text-zinc-200
                  text-sm
                  font-semibold
                  tracking-wider
                  uppercase
                  transition-all
                  duration-300
                  hover:border-white/50
                  hover:bg-white/5
                  hover:text-white
                  active:scale-[0.98]
                  cursor-pointer
                "
              >
                <span>VIEW SELECTED WORK</span>
              </Link>
            </motion.div>

            {/* Value Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-400 border-t border-white/5 pt-5"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9B111E]" />
                100% Custom Engineering
              </span>
              <span className="text-zinc-600">•</span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9B111E]" />
                Direct Founder Involvement
              </span>
              <span className="text-zinc-600">•</span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9B111E]" />
                Zero Template Bloat
              </span>
            </motion.div>

          </div>

          {/* ── Right Column: Futuristic Interactive System Visual HUD ── */}
          <motion.div
            className="lg:col-span-6 xl:col-span-6 h-[440px] sm:h-[480px] lg:h-[520px] xl:h-[560px] w-full"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            <HeroVisual />
          </motion.div>

        </div>
      </div>

      {/* Engineering Benchmarks Bar */}
      <div className="border-t border-white/10 bg-zinc-950/70 backdrop-blur-xl py-6 relative z-10">
        <div className="container-elixir">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            
            <div className="flex flex-col gap-1 border-l-2 border-[#9B111E] pl-4">
              <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                {"// PAGE PERFORMANCE"}
              </span>
              <span className="font-mono text-base lg:text-lg font-bold text-white flex items-center gap-2">
                Sub-2s Loads
                <span className="text-[10px] font-normal text-emerald-400 font-mono">Global Edge</span>
              </span>
            </div>

            <div className="flex flex-col gap-1 border-l-2 border-white/20 pl-4">
              <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                {"// ARCHITECTURE"}
              </span>
              <span className="font-mono text-base lg:text-lg font-bold text-white flex items-center gap-2">
                Next.js & TypeScript
                <span className="text-[10px] font-normal text-emerald-400 font-mono">Clean Code</span>
              </span>
            </div>

            <div className="flex flex-col gap-1 border-l-2 border-[#9B111E] pl-4">
              <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                {"// LEADERSHIP"}
              </span>
              <span className="font-mono text-base lg:text-lg font-bold text-white">
                Direct Founder Access
              </span>
            </div>

            <div className="flex flex-col gap-1 border-l-2 border-white/20 pl-4">
              <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                {"// IP & SOURCE CODE"}
              </span>
              <span className="font-mono text-base lg:text-lg font-bold text-white flex items-center gap-2">
                100% Ownership
                <span className="text-[10px] font-normal text-emerald-400 font-mono">Zero Lock-in</span>
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
