"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, ShieldCheck, Target, ArrowRight, Phone, Mail, Compass, Users } from "lucide-react";
import PageWrapper from "@/components/ui/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import GlassCard from "@/components/ui/GlassCard";
import CTASection from "@/components/ui/CTASection";
import PageTransition from "@/components/ui/PageTransition";
import { FOUNDERS } from "@/data/founders";
import { PHONE_NUMBERS, CONTACT_EMAIL } from "@/data/contact";

const VALUES = [
  {
    icon: Zap,
    title: "Engineering Over Templates",
    desc: "We build custom digital architectures using modern stacks. No bloated themes, no fragile page builders, and zero technical dead-ends that stifle growth.",
  },
  {
    icon: Target,
    title: "Business Outcome Focus",
    desc: "Technology must serve a clear business purpose. We evaluate every design, workflow, and line of code against speed, conversion, and operational return.",
  },
  {
    icon: Compass,
    title: "Disciplined Execution",
    desc: "With operational rigor inspired by maritime and engineering governance, we enforce strict milestones, clean communication, and reliable delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Partnership",
    desc: "We don't vanish after launch. We serve as continuous technology partners, keeping your digital infrastructure fast, secure, and evolving with your market.",
  },
];

const CAPABILITIES_SUMMARY = [
  { label: "Website Design & Development", desc: "Fast, custom websites engineered to convert visitors into clients." },
  { label: "Web Applications", desc: "Custom operational software and portals built around your business logic." },
  { label: "SaaS Development", desc: "Scalable multi-tenant platforms ready for recurring subscription models." },
  { label: "AI & Workflow Automation", desc: "Intelligent systems that eliminate manual bottlenecks and repetitive tasks." },
  { label: "UI / UX Design", desc: "Minimal, research-backed user interfaces that build immediate brand authority." },
  { label: "SEO & Growth Strategy", desc: "Technical and content optimization targeted at buyer-intent search queries." },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      <PageTransition>
        <PageHero
          badge="// ABOUT ELIXIR WEBS"
          title={
            <>
              A modern digital studio built for companies that{" "}
              <span className="text-[#9B111E]">value real craftsmanship.</span>
            </>
          }
          subtitle="Elixir Webs is a digital and technology studio. We partner with ambitious founders, growing businesses, and established companies to build high-performance websites, custom web applications, SaaS platforms, and digital growth systems."
        />

        {/* ── Studio Narrative / Philosophy ── */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <GlassCard className="p-8 md:p-12">
                <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-4">
                  // OUR IDENTITY & STORY
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
                  Moving beyond generic agency templates.
                </h2>
                <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
                  <p>
                    Most web agencies operate on high volume and interchangeable templates. The outcome is predictable: slow loading speeds, bloated dependencies, and websites that look identical to every competitor in the market.
                  </p>
                  <p>
                    Elixir Webs was formed with a fundamentally different premise: treating web presences and software platforms as critical business infrastructure.
                  </p>
                  <p>
                    We unite modern software engineering, clean minimal design, and disciplined operational delivery. When you work with us, you work directly with thinkers, builders, and strategists who take personal pride in your business outcome.
                  </p>
                </div>
              </GlassCard>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-6 backdrop-blur-md">
                <span className="font-mono text-xs text-[#9B111E] uppercase tracking-wider block mb-2">
                  // HOW WE THINK
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Minimalism & Speed</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Fast sites build instant trust. Every millisecond saved directly improves user retention and search engine rankings.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-6 backdrop-blur-md">
                <span className="font-mono text-xs text-[#9B111E] uppercase tracking-wider block mb-2">
                  // HOW WE BUILD
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Modern Technology Stacks</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Using Next.js, TypeScript, and modern API architectures ensures your platform is secure, flexible, and future-ready.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-950/40 p-6 backdrop-blur-md">
                <span className="font-mono text-xs text-[#9B111E] uppercase tracking-wider block mb-2">
                  // HOW WE PARTNER
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Direct Founder Accountability</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  No junior handoffs or disconnected account managers. Our founders stay actively engaged with your milestones.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Prominent Meet the Founders Section (Step 2 Integration) ── */}
        <section className="relative mx-auto max-w-7xl px-6 py-20 border-t border-white/10">
          <div className="rounded-3xl border border-[#9B111E]/40 bg-gradient-to-b from-zinc-950/90 to-black p-8 sm:p-12 lg:p-16 backdrop-blur-xl relative overflow-hidden shadow-2xl">
            {/* Ambient Ruby Accent */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#9B111E]/10 blur-[140px]"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-2 font-semibold">
                    // STUDIO LEADERSHIP
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    Meet the Founders
                  </h2>
                </div>

                <Link
                  href="/meet-the-founders"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#9B111E] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:bg-[#b81423] hover:shadow-[0_0_25px_rgba(155,17,30,0.5)] active:scale-95"
                >
                  <span>Meet the Founders</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Engaging Narrative Introduction */}
              <p className="max-w-3xl text-base sm:text-lg text-zinc-300 leading-relaxed">
                Elixir Webs is built and led by its founders, bringing together different experiences,
                perspectives, and expertise to create digital solutions for businesses.
                From modern web architecture and client growth strategy to maritime-grade operational discipline,
                our leadership team is hands-on and committed to every client project.
              </p>

              {/* Founder Cards Preview */}
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {FOUNDERS.map((founder) => (
                  <div
                    key={founder.id}
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#9B111E]/50 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] font-mono text-base font-bold text-white">
                        {founder.photoPlaceholder.initials}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg group-hover:text-white">
                          {founder.name}
                        </h3>
                        <span className="font-mono text-xs text-[#9B111E] uppercase">
                          {founder.designation}
                        </span>
                      </div>
                    </div>

                    {founder.backgroundTag && (
                      <div className="mb-3">
                        <span className="font-mono text-[11px] text-zinc-400 bg-white/[0.04] px-2.5 py-1 rounded border border-white/5">
                          {founder.backgroundTag}
                        </span>
                      </div>
                    )}

                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                      {founder.bio[0]}
                    </p>

                    <div className="mt-4 pt-4 border-t border-white/5">
                      <Link
                        href={`/meet-the-founders#${founder.id}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 group-hover:text-[#9B111E] transition-colors uppercase"
                      >
                        <span>View Profile</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Prominent Button Bottom */}
              <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-sm text-zinc-400">
                  Read the complete story, background, and vision behind Elixir Webs.
                </span>
                <Link
                  href="/meet-the-founders"
                  className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-white hover:text-[#9B111E] transition-colors"
                >
                  <span>Meet the Founders &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Core Operating Principles ── */}
        <section className="mx-auto max-w-7xl px-6 py-20 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.3em] text-[#9B111E] uppercase block mb-3">
              // PRINCIPLES & STANDARDS
            </span>
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              How we approach every digital initiative
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard hover className="p-8 h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E]">
                        <Icon size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-white">{val.title}</h3>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">{val.desc}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── Services & Solutions Overview ── */}
        <section className="mx-auto max-w-7xl px-6 py-16 border-t border-white/10">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-2">
              // CAPABILITIES
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              What we do for growing companies
            </h2>
            <p className="mt-3 text-zinc-400 text-sm sm:text-base">
              From initial digital strategy through custom architecture and long-term maintenance.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES_SUMMARY.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/5 bg-zinc-950/40 p-5 hover:border-white/15 transition-colors"
              >
                <h4 className="font-bold text-white text-base mb-1.5">{item.label}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Direct Phone & Studio Contact Section ── */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-8 sm:p-10 backdrop-blur-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div>
                <span className="font-mono text-xs text-[#9B111E] uppercase tracking-widest block mb-2 font-semibold">
                  // CONNECT DIRECTLY WITH ELIXIR WEBS
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Speak with our team today.
                </h3>
                <p className="mt-2 text-sm text-zinc-400 max-w-lg">
                  Reach out to us directly by phone or email to discuss your website, application, or digital growth project.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#9B111E] px-6 py-3 font-mono text-xs uppercase tracking-wider text-white transition-all hover:bg-[#b81423]"
                >
                  <span>CONTACT STUDIO</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-white hover:text-white transition-colors"
                >
                  <Mail size={14} className="text-[#9B111E]" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            {/* Direct Phone Lines Grid */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest block mb-3">
                // DIRECT CALL LINES (CALL / WHATSAPP)
              </span>
              <div className="grid gap-3 sm:grid-cols-3">
                {PHONE_NUMBERS.map((phone) => (
                  <a
                    key={phone.number}
                    href={phone.tel}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-3 text-zinc-300 transition-all hover:border-[#9B111E]/40 hover:bg-[#9B111E]/5 hover:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <Phone size={13} className="text-[#9B111E]" />
                      <span className="font-mono text-xs sm:text-sm font-medium">{phone.formatted}</span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500 hover:text-[#9B111E]">
                      CALL &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to elevate your digital presence?"
          subtitle="Explore our services or contact us directly to discuss your business goals."
          primary={{ label: "Start a Project", href: "/contact" }}
          secondary={{ label: "View Selected Work", href: "/portfolio" }}
        />
      </PageTransition>
    </PageWrapper>
  );
}
