"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Compass, Code2 } from "lucide-react";
import { FOUNDERS } from "@/data/founders";

export default function FounderSpotlight() {
  return (
    <section className="relative py-28 lg:py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Background ambient ruby glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-[#9B111E]/5 blur-[160px]"
      />

      <div className="container-elixir relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-4 font-semibold">
              // 08. STUDIO LEADERSHIP
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Built and actively led by its founders.
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
              When you partner with Elixir Webs, you don't get handed off to junior coordinators.
              Our three founders lead technical architecture, operational delivery, and business strategy directly.
            </p>
          </div>

          <Link
            href="/meet-the-founders"
            className="inline-flex items-center gap-2 rounded-xl bg-[#9B111E] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:bg-[#b81423] hover:shadow-[0_0_25px_rgba(155,17,30,0.5)] self-start"
          >
            <span>Meet the Founders</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* 3 Founders Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <div
              key={founder.id}
              className="group relative rounded-2xl border border-white/10 bg-zinc-950/50 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#9B111E]/40 hover:bg-zinc-950/80"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] font-mono text-base font-bold text-white">
                    {founder.photoPlaceholder.initials}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9B111E] bg-[#9B111E]/10 border border-[#9B111E]/30 px-2.5 py-1 rounded-full font-semibold">
                    {founder.designation}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {founder.name}
                </h3>

                {founder.backgroundTag && (
                  <p className="font-mono text-xs text-zinc-400 mb-4">
                    {founder.backgroundTag}
                  </p>
                )}

                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {founder.bio[0]}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-500 uppercase">
                  ACTIVE LEADERSHIP
                </span>
                <Link
                  href={`/meet-the-founders#${founder.id}`}
                  className="font-mono text-xs text-zinc-400 group-hover:text-[#9B111E] transition-colors inline-flex items-center gap-1"
                >
                  <span>PROFILE</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Vision Link banner */}
        <div className="mt-12 rounded-xl border border-white/5 bg-white/[0.01] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-400">
            Read how maritime discipline and modern software engineering shape how we build client projects.
          </p>
          <Link
            href="/meet-the-founders"
            className="font-mono text-xs uppercase tracking-wider text-[#9B111E] hover:text-white transition-colors shrink-0"
          >
            Learn about our founding vision &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}
