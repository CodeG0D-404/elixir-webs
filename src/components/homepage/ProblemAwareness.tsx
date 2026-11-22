"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AlertTriangle, Clock, Layers, Workflow, ArrowRight } from "lucide-react";

export default function ProblemAwareness() {
  const problems = [
    {
      icon: Clock,
      category: "CONVERSION BARRIER",
      metric: "53% Drop-off Rate",
      title: "The Speed & Performance Deficit",
      subtitle: "Slow load times silently cost you customers",
      description:
        "When a website takes longer than 2.5 seconds to load, over half of potential clients abandon the page. Outdated CMS setups and bloated page builders load megabytes of unnecessary scripts, damaging both search engine rankings and first impressions.",
      resolution: "Custom Next.js builds loading under 1.5s globally.",
    },
    {
      icon: Layers,
      category: "GROWTH RESTRICTION",
      metric: "Template Ceilings",
      title: "Cookie-Cutter Template Limits",
      subtitle: "Off-the-shelf themes cannot support unique business logic",
      description:
        "Generic themes and restrictive site builders force your business to fit their pre-packaged structure. When you need custom client workflows, complex pricing logic, or specialized portal integrations, templates break down and accumulate technical debt.",
      resolution: "Bespoke engineering designed around your exact business model.",
    },
    {
      icon: Workflow,
      category: "OPERATIONAL WASTE",
      metric: "Manual Friction",
      title: "Disconnected Business Tools",
      subtitle: "Disparate software wastes team hours and causes errors",
      description:
        "When your website, CRM, invoicing, lead intake, and internal tracking operate in silos, your team wastes critical hours manually copying data and troubleshooting sync issues instead of focusing on revenue-generating work.",
      resolution: "Integrated automated pipelines connecting your entire tech stack.",
    },
  ];

  return (
    <section className="relative py-28 lg:py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Subtle Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="container-elixir relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-4 font-semibold">
            // 02. THE CHALLENGE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            The hidden cost of standard agency templates.
          </h2>
          <p className="mt-6 text-zinc-400 max-w-2xl text-base sm:text-lg leading-relaxed">
            Most digital projects fail not because of a lack of effort, but because they are built on
            fragile foundations. We address the root issues that prevent business websites and platforms
            from delivering real commercial value.
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {problems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="
                  group
                  relative
                  rounded-2xl
                  border
                  border-white/10
                  bg-zinc-950/50
                  p-8
                  flex
                  flex-col
                  justify-between
                  transition-all
                  duration-300
                  hover:border-[#9B111E]/40
                  hover:bg-zinc-950/80
                "
              >
                <div>
                  {/* Category & Metric Header */}
                  <div className="flex items-center justify-between font-mono text-xs text-zinc-500 mb-6 pb-4 border-b border-white/5">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-[#9B111E] font-semibold">
                      {item.metric}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E]">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>

                  <div className="text-xs text-zinc-400 tracking-wide uppercase font-mono font-medium mb-4">
                    {item.subtitle}
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {/* The Elixir Solution */}
                <div className="mt-8 pt-6 border-t border-white/5 font-mono text-xs">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider block mb-1">
                    OUR APPROACH
                  </span>
                  <span className="text-zinc-200 font-sans text-xs">
                    {item.resolution}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Section Footnote */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.01] p-6 text-sm text-zinc-400">
          <span>
            Ready to upgrade your business from fragile templates to high-performance custom architecture?
          </span>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9B111E] hover:text-white transition-colors"
          >
            <span>Explore our full services &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
