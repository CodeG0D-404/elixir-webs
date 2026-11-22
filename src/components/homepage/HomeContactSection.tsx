"use client";

import Link from "next/link";
import { ArrowRight, Phone, Mail, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { PHONE_NUMBERS, CONTACT_EMAIL, LOCATION_STRING } from "@/data/contact";

export default function HomeContactSection() {
  return (
    <section id="contact" className="relative py-28 lg:py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Background ambient lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[800px] rounded-full bg-[#9B111E]/5 blur-[180px]"
      />

      <div className="container-elixir relative z-10">
        <div className="rounded-3xl border border-[#9B111E]/30 bg-gradient-to-b from-zinc-950 via-zinc-950/90 to-black p-8 sm:p-12 lg:p-16 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column: Heading, Value proposition, and Trust Points */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#9B111E]/30 bg-[#9B111E]/10 px-3.5 py-1 font-mono text-[11px] text-[#9B111E] uppercase font-semibold mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E] animate-pulse" />
                // READY TO ENGINEER YOUR PLATFORM
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Let&apos;s build a digital presence that delivers real business growth.
              </h2>

              <p className="mt-6 max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
                Whether you need a high-performance website, a custom business application,
                or a scalable SaaS product, our team is ready to evaluate your goals and map out a practical roadmap.
              </p>

              {/* Trust badges */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 border-t border-white/10 text-xs font-mono text-zinc-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-[#9B111E] shrink-0" />
                  <span>Sub-24h Initial Discovery</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-[#9B111E] shrink-0" />
                  <span>Direct Founder Accountability</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-[#9B111E] shrink-0" />
                  <span>100% Custom Code & IP Transfer</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-[#9B111E] shrink-0" />
                  <span>Zero Template Vendor Lock-in</span>
                </div>
              </div>

              {/* Primary action buttons */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#9B111E] px-8 py-4 font-mono text-xs uppercase tracking-wider font-semibold text-white transition-all hover:bg-[#b81423] hover:shadow-[0_0_30px_rgba(155,17,30,0.55)] active:scale-95"
                >
                  <span>START A PROJECT</span>
                  <ArrowRight size={15} />
                </Link>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-4 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-white hover:text-white transition-colors"
                >
                  <Mail size={14} className="text-[#9B111E]" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Direct Phone Lines Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-black/60 p-6 sm:p-8 backdrop-blur-xl">
                <div className="font-mono text-xs text-[#9B111E] uppercase tracking-widest font-semibold mb-2">
                  // DIRECT CALL LINES
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Speak Directly With Us
                </h3>
                <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                  Call any of our three direct lines for immediate project inquiries, technical scoping, or partnership discussions.
                </p>

                <div className="space-y-3">
                  {PHONE_NUMBERS.map((phone) => (
                    <a
                      key={phone.number}
                      href={phone.tel}
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 text-zinc-200 transition-all hover:border-[#9B111E]/60 hover:bg-[#9B111E]/5 hover:text-white"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#9B111E] transition-colors group-hover:border-[#9B111E]">
                          <Phone size={15} />
                        </div>
                        <div>
                          <span className="font-mono text-sm sm:text-base font-semibold block">
                            {phone.formatted}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500">
                            {phone.label} · Tap to call
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 group-hover:text-[#9B111E] transition-colors">
                        CALL &rarr;
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>{LOCATION_STRING}</span>
                  <span className="text-emerald-400 font-medium">Lines Active</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
