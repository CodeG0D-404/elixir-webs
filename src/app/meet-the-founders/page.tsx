import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Mail, Compass, ShieldCheck, Code2, Users2 } from "lucide-react";
import Image from "next/image";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import { FOUNDERS } from "@/data/founders";
import { PHONE_NUMBERS, CONTACT_EMAIL } from "@/data/contact";

export const metadata: Metadata = {
  title: "Meet the Founders",
  description:
    "Meet the leadership behind Elixir Webs: Surajit Shill, Vijay Kumar, and Sitesh Singh. Bringing together engineering discipline, operational rigor, and strategic business growth.",
  openGraph: {
    title: "Meet the Founders | Elixir Webs",
    description:
      "The leadership team guiding Elixir Webs: multidisciplinary expertise engineering modern digital experiences and business solutions.",
  },
};

export default function MeetTheFoundersPage() {
  return (
    <PageWrapper>
      {/* ── Page Hero ── */}
      <PageHero
        badge="// LEADERSHIP & STUDIO FOUNDERS"
        title={
          <>
            The minds and discipline{" "}
            <span className="text-[#9B111E]">behind Elixir Webs.</span>
          </>
        }
        subtitle="Elixir Webs is founded and actively led by three partners uniting engineering precision, maritime operational rigor, and strategic business digitalization. We work directly with our clients on every mission."
      />

      {/* ── Founders Showcase Section ── */}
      <section className="relative mx-auto max-w-7xl px-6 py-12 lg:py-20">
        <div className="grid gap-12 lg:gap-16">
          {FOUNDERS.map((founder, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={founder.id}
                id={founder.id}
                className="scroll-mt-24 rounded-3xl border border-white/10 bg-zinc-950/60 p-8 sm:p-10 lg:p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-white/20"
              >
                {/* Subtle ruby aura */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -top-24 ${
                    isReversed ? "-left-24" : "-right-24"
                  } h-80 w-80 rounded-full bg-[#9B111E]/10 blur-[130px]`}
                />

                <div
                  className={`grid gap-10 lg:grid-cols-12 lg:items-center ${
                    isReversed ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Portrait Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:col-start-8" : ""
                    }`}
                  >
                    <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-900 to-black p-4 flex flex-col justify-between shadow-[0_16px_40px_rgba(0,0,0,0.8)]">
                      {/* Technical corner marks */}
                      <div className="absolute top-2 left-2 font-mono text-[9px] text-zinc-600 tracking-wider">
                        // PROFILE_ID: {founder.id.toUpperCase()}
                      </div>
                      <div className="absolute top-2 right-2 font-mono text-[9px] text-[#9B111E] tracking-wider">
                        [ FOUNDER ]
                      </div>

                      {/* Photo Placeholder / Portrait Container */}
                      <div className="relative flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center my-6">
                        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] shadow-inner text-3xl font-mono font-bold text-white tracking-wider">
                          {founder.photoPlaceholder.initials}
                        </div>
                        <h4 className="mt-5 font-mono text-sm uppercase tracking-widest text-zinc-300">
                          {founder.name}
                        </h4>
                        <span className="mt-1 text-xs text-[#9B111E] font-mono uppercase tracking-wider">
                          {founder.designation}
                        </span>
                        <div className="mt-4 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-zinc-500">
                          {founder.photoPlaceholder.label}
                        </div>
                      </div>

                      {/* Bottom Portrait Meta */}
                      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-500">
                        <span>ELIXIR WEBS LEADERSHIP</span>
                        <span className="text-zinc-400">ACTIVE FOUNDER</span>
                      </div>
                    </div>
                  </div>

                  {/* Profile Copy & Details Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:col-start-1" : ""
                    }`}
                  >
                    {/* Header Badges */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="rounded-full bg-[#9B111E]/15 border border-[#9B111E]/30 px-3.5 py-1 font-mono text-xs tracking-wider text-[#9B111E] uppercase font-semibold">
                        {founder.designation}
                      </span>
                      {founder.backgroundTag && (
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                          {founder.backgroundTag}
                        </span>
                      )}
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {founder.name}
                    </h2>

                    {/* Bio Paragraphs */}
                    <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-zinc-300 font-normal">
                      {founder.bio.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Key Focus & Leadership Areas */}
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-4">
                        // CORE LEADERSHIP & EXPERTISE
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {founder.focusAreas.map((area) => (
                          <div
                            key={area}
                            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm text-zinc-300"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E]" />
                            <span>{area}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Connect action */}
                    <div className="mt-8 flex items-center gap-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9B111E] hover:text-white transition-colors"
                      >
                        <span>Collaborate with {founder.name.split(" ")[0]}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Studio Vision Section ── */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-4">
              // FOUNDING PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Why we built Elixir Webs.
            </h2>
            <p className="mt-6 text-base text-zinc-400 leading-relaxed">
              We established Elixir Webs out of a shared frustration with the status quo in the web and digital agency industry. Too many businesses are sold bloated templates, opaque promises, and fragile solutions that require constant patching.
            </p>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">
              Our vision is to operate as a disciplined digital studio where engineering craft, operational reliability, and commercial value converge.
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            <GlassCard className="p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] mb-5">
                <Code2 size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Zero Template Dependency</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We write custom code and engineer purpose-built architectures designed around your exact business needs.
              </p>
            </GlassCard>

            <GlassCard className="p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] mb-5">
                <Compass size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Maritime-Grade Discipline</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Procedural precision, clear checklists, and robust governance ensure deadlines are respected and code is reliable.
              </p>
            </GlassCard>

            <GlassCard className="p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] mb-5">
                <Users2 size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Direct Founder Access</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                You work directly with founders and senior practitioners who hold personal accountability for your project outcome.
              </p>
            </GlassCard>

            <GlassCard className="p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] mb-5">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Measurable Commercial Impact</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every line of code and interface decision is tested against conversion, speed, and real revenue generation.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ── Direct Founder Contact Block ── */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl border border-[#9B111E]/30 bg-gradient-to-r from-[#9B111E]/10 via-zinc-950 to-black p-8 sm:p-12 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#9B111E] font-semibold block mb-2">
                // SPEAK DIRECTLY WITH OUR TEAM
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Have a project or partnership in mind?
              </h3>
              <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-xl">
                Reach out to our leadership directly. We are always glad to review your objectives and suggest the right digital path.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9B111E] px-7 py-3.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:bg-[#b81423] hover:shadow-[0_0_25px_rgba(155,17,30,0.5)]"
              >
                <span>INITIATE DISCOVERY</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-zinc-300 transition-colors hover:border-white hover:text-white"
              >
                <span>ABOUT OUR STUDIO</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-400">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-zinc-500 uppercase">// DIRECT LINES:</span>
              {PHONE_NUMBERS.map((p) => (
                <a
                  key={p.number}
                  href={p.tel}
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#9B111E] transition-colors"
                >
                  <Phone size={11} className="text-[#9B111E]" />
                  <span>{p.formatted}</span>
                </a>
              ))}
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#9B111E] transition-colors"
            >
              <Mail size={11} className="text-[#9B111E]" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Reusable Bottom CTA ── */}
      <CTASection
        title="Ready to build with Elixir Webs?"
        subtitle="Let's engineer a digital presence that positions your business at the forefront of your industry."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "Explore Our Work", href: "/portfolio" }}
      />
    </PageWrapper>
  );
}
