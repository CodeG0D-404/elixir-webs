"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Monitor,
  Cpu,
  Sliders,
  BookOpen,
  ClipboardCheck,
  Layers,
  Phone,
  Mail,
  Globe,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  QUICK_STATS,
  SIMULATOR_OVERVIEWS,
  SIMULATOR_DETAILS,
  INSTRUCTOR_CAPABILITIES,
  BROCHURES,
  WHY_CHOOSE_ITEMS,
} from "@/data/maritimeSimulation";
import {
  HeroSimulatorConsole,
  SimulatorSchematic,
  InstructorStationVisual,
} from "./SimulatorVisuals";

const WHY_ICONS = [Cpu, Monitor, Sliders, BookOpen, ClipboardCheck, Layers];

export default function MaritimeSimulationContent() {
  return (
    <div className="overflow-x-hidden">
      {/* ── 1. HERO SECTION ── */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-24 px-6">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-72 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[#9B111E]/10 blur-[150px]"
        />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-6"
            >
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E] animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.28em] text-zinc-400 uppercase">
                  MARITIME TRAINING SOFTWARE · STCW
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4rem] font-extrabold tracking-tight leading-[0.98] text-white mb-6">
                Three STCW Simulators.{" "}
                <span className="text-[#9B111E]">One Standard PC.</span>
              </h1>

              <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-xl mb-9">
                GMDSS, Engine Room and Advanced IGF (dual-fuel) simulators for maritime training institutes. Each simulator runs on standard PCs, with an instructor station that controls the whole class.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#book-demonstration"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#9B111E] px-7 py-3.5 font-medium text-white transition-all duration-300 hover:bg-[#b81423] hover:shadow-[0_0_30px_rgba(155,17,30,0.4)] active:scale-[0.98]"
                >
                  <span>Book a Live Demonstration</span>
                  <ArrowRight size={17} />
                </a>

                <a
                  href="#simulators"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.02] px-7 py-3.5 font-medium text-zinc-200 transition-all duration-300 hover:border-white hover:text-white active:scale-[0.98]"
                >
                  <span>Explore Simulators</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-6"
            >
              <HeroSimulatorConsole />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. QUICK STATISTICS SECTION ── */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-5 sm:grid-cols-3">
          {QUICK_STATS.map((stat) => (
            <GlassCard key={stat.label} className="p-7 sm:p-8 flex flex-col justify-between">
              <div className="font-mono text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="text-base font-bold text-white">{stat.label}</div>
                <p className="mt-1 text-sm text-zinc-400">{stat.detail}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── 3. THREE SIMULATOR OVERVIEW SECTION ── */}
      <section
        id="simulators"
        className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-3xl mb-14">
          <SectionLabel className="mb-4">THE SIMULATORS</SectionLabel>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Built Around the Course, Not Just the Equipment.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
            Every exercise follows the IMO model course for that subject, so trainees learn the procedure, and the instructor can show an auditor what was done.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {SIMULATOR_OVERVIEWS.map((sim) => {
            const detail = SIMULATOR_DETAILS.find((d) => d.id === sim.id);
            return (
              <GlassCard
                key={sim.id}
                hover
                className="p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="rounded-full bg-[#9B111E]/15 border border-[#9B111E]/30 px-3 py-1 font-mono text-[11px] tracking-wider text-[#9B111E] uppercase font-semibold">
                      {sim.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {sim.badgeCode}
                    </span>
                  </div>

                  {/* Compact Visual */}
                  <div className="mb-6">
                    <SimulatorSchematic
                      id={sim.id}
                      modules={(detail?.consoleModules ?? []).slice(0, 4)}
                    />
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {sim.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {sim.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-zinc-500 uppercase">Course</span>
                    <span className="font-mono text-zinc-200 text-right">{sim.courseMapping}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-zinc-500 uppercase">Stations</span>
                    <span className="font-mono text-zinc-200">{sim.stations}</span>
                  </div>

                  <a
                    href={`#${sim.anchorId}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:border-[#9B111E] hover:bg-[#9B111E]"
                  >
                    <span>Explore Simulator</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* ── 4. DETAILED SIMULATOR SECTIONS ── */}
      <section className="relative mx-auto max-w-7xl px-6 py-12 space-y-16 lg:space-y-24">
        {SIMULATOR_DETAILS.map((sim, index) => {
          const isReversed = index % 2 === 1;
          return (
            <div
              key={sim.id}
              id={sim.anchorId}
              className="scroll-mt-24 rounded-3xl border border-white/10 bg-zinc-950/60 p-7 sm:p-10 lg:p-12 backdrop-blur-xl relative overflow-hidden"
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute -top-24 ${
                  isReversed ? "-left-24" : "-right-24"
                } h-72 w-72 rounded-full bg-[#9B111E]/10 blur-[130px]`}
              />

              <div
                className={`relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center ${
                  isReversed ? "lg:grid-flow-dense" : ""
                }`}
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:col-start-7" : ""
                  }`}
                >
                  <span className="font-mono text-xs text-[#9B111E] uppercase tracking-[0.2em] block mb-3">
                    // {sim.eyebrow}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {sim.heading}
                  </h2>
                  <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
                    {sim.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-zinc-300">
                      {sim.courseMapping}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-zinc-300">
                      {sim.stations}
                    </span>
                  </div>

                  <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                    {sim.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#9B111E] shrink-0 mt-1"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:col-start-1" : ""
                  }`}
                >
                  <SimulatorSchematic
                    id={sim.id}
                    modules={sim.consoleModules}
                    metrics={sim.telemetryMetrics}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ── 5. INSTRUCTOR STATION SECTION ── */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionLabel className="mb-4">INSTRUCTOR STATION</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              One Instructor. The Whole Class. Full Control.
            </h2>
            <p className="mt-5 text-base text-zinc-400 leading-relaxed">
              Manage every trainee workstation from a single instructor console designed for live supervision, fault injection, and audit-ready assessment.
            </p>

            <ul className="mt-7 space-y-3">
              {INSTRUCTOR_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-3 text-sm sm:text-base text-zinc-200"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B111E] shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <InstructorStationVisual />
          </div>
        </div>
      </section>

      {/* ── 6. COMPARISON TABLE ── */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10">
        <div className="max-w-2xl mb-10">
          <SectionLabel className="mb-4">COURSE MATRIX</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Which Simulator for Which Course?
          </h2>
        </div>

        {/* Desktop & Tablet Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/10 bg-zinc-950/70 backdrop-blur-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02] font-mono text-xs uppercase tracking-wider text-zinc-400">
                <th className="py-4 px-6">Simulator</th>
                <th className="py-4 px-6">IMO Model Course</th>
                <th className="py-4 px-6">STCW</th>
                <th className="py-4 px-6">Stations</th>
                <th className="py-4 px-6">Highlights</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {SIMULATOR_OVERVIEWS.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <td className="py-5 px-6 font-bold text-white">
                    {row.shortName}
                  </td>
                  <td className="py-5 px-6 font-mono text-zinc-300">
                    {row.imoCourse}
                  </td>
                  <td className="py-5 px-6 font-mono text-[#9B111E] font-semibold">
                    {row.stcwCode}
                  </td>
                  <td className="py-5 px-6 font-mono text-zinc-300">
                    {row.stationsCompact}
                  </td>
                  <td className="py-5 px-6 text-zinc-400">{row.highlights}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="grid gap-4 md:hidden">
          {SIMULATOR_OVERVIEWS.map((row) => (
            <GlassCard key={row.id} className="p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-lg font-bold text-white">{row.shortName}</span>
                <span className="font-mono text-xs text-[#9B111E] font-semibold">
                  STCW {row.stcwCode}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block font-mono text-zinc-500 uppercase">IMO Course</span>
                  <span className="font-mono text-zinc-200">{row.imoCourse}</span>
                </div>
                <div>
                  <span className="block font-mono text-zinc-500 uppercase">Stations</span>
                  <span className="font-mono text-zinc-200">{row.stationsCompact}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5 text-xs text-zinc-400">
                {row.highlights}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── 7. NEW SECTION: DOWNLOAD BROCHURES ── */}
      <section
        id="brochures"
        className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-64 max-w-3xl rounded-full bg-[#9B111E]/8 blur-[140px]"
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto mb-14">
          <SectionLabel align="center" className="mb-4">
            PRODUCT BROCHURES
          </SectionLabel>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Download Brochure for Our Three Different Simulators.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
            Explore the features, training capabilities, course mapping and technical details of each Elixir Webs maritime simulator. Download the brochure that matches your institute&apos;s training requirements.
          </p>
        </div>

        <div className="relative z-10 grid gap-7 lg:grid-cols-3">
          {BROCHURES.map((brochure) => (
            <GlassCard
              key={brochure.key}
              hover
              className="p-7 sm:p-8 flex flex-col justify-between border-white/10"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#9B111E]">
                    <FileText size={20} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
                    {brochure.courseTag}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {brochure.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {brochure.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a
                  href={brochure.href}
                  download={brochure.filename}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#9B111E] px-5 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#b81423] hover:shadow-[0_0_24px_rgba(155,17,30,0.4)] active:scale-[0.98]"
                >
                  <Download size={16} />
                  <span>{brochure.buttonLabel}</span>
                </a>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── 8. WHY CHOOSE ELIXIR WEBS? ── */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10">
        <div className="max-w-2xl mb-12">
          <SectionLabel className="mb-4">WHY ELIXIR WEBS</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Choose Elixir Webs?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[idx % WHY_ICONS.length];
            return (
              <GlassCard key={item.title} className="p-6 sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] mb-5">
                  <Icon size={19} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* ── 9. FINAL CTA SECTION ── */}
      <section
        id="book-demonstration"
        className="relative py-24 px-6 border-t border-white/10 scroll-mt-24 overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[320px] w-[620px] rounded-full bg-[#9B111E]/10 blur-[140px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <GlassCard className="p-8 sm:p-12 text-center border-white/10">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] tracking-[0.28em] text-zinc-400 uppercase">
                20-MINUTE ONLINE FACULTY SESSION
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
              Book a Live Demonstration.
            </h2>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-9">
              See all three simulators run and assessed live in a 20-minute online session for your principal and faculty.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href="mailto:info@elixirwebs.com?subject=Live%20Demonstration%20Request%20-%20Maritime%20Simulators"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#9B111E] px-8 py-4 font-medium text-white transition-all duration-300 hover:bg-[#b81423] hover:shadow-[0_0_30px_rgba(155,17,30,0.4)] active:scale-[0.98]"
              >
                <span>Book a Live Demonstration</span>
                <ArrowRight size={17} />
              </a>

              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.02] px-8 py-4 font-medium text-zinc-200 transition-all duration-300 hover:border-white hover:text-white active:scale-[0.98]"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>

            {/* Direct Maritime Contact Channels */}
            <div className="pt-8 border-t border-white/10 grid gap-3 sm:grid-cols-3 text-left">
              <a
                href="tel:+919304384685"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-[#9B111E]/50 hover:bg-[#9B111E]/5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#9B111E] shrink-0">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </span>
                  <span className="block text-sm font-medium text-white truncate group-hover:text-[#9B111E] transition-colors">
                    +91 93043 84685
                  </span>
                </div>
              </a>

              <a
                href="mailto:info@elixirwebs.com"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-[#9B111E]/50 hover:bg-[#9B111E]/5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#9B111E] shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Email
                  </span>
                  <span className="block text-sm font-medium text-white truncate group-hover:text-[#9B111E] transition-colors">
                    info@elixirwebs.com
                  </span>
                </div>
              </a>

              <a
                href="https://www.elixirwebs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-[#9B111E]/50 hover:bg-[#9B111E]/5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#9B111E] shrink-0">
                  <Globe size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Website
                  </span>
                  <span className="block text-sm font-medium text-white truncate group-hover:text-[#9B111E] transition-colors">
                    www.elixirwebs.com
                  </span>
                </div>
              </a>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
