"use client";

import { motion } from "framer-motion";

export default function ProblemAwareness() {
  const problems = [
    {
      code: "SYS_ERR_01",
      metric: "53% Drop-off",
      title: "The Performance Bottleneck",
      subtitle: "Latency kills conversion rates",
      description:
        "Every second of page load delay drops conversions by up to 20%. Generic templates and bloated CMS systems load megabytes of redundant JavaScript, pushing page-load past critical thresholds and ruining search rankings.",
      status: "DEGRADED",
      color: "text-amber-500",
    },
    {
      code: "SYS_ERR_02",
      metric: "WordPress / Webflow",
      title: "The Template Ceilings",
      subtitle: "Cookie-cutter builds limit growth",
      description:
        "Relying on generic drag-and-drop page builders locks your business into restrictive layouts, fragile plugin dependencies, and massive technical debt. Custom business logic becomes impossible to integrate.",
      status: "RESTRICTED",
      color: "text-orange-500",
    },
    {
      code: "SYS_ERR_03",
      metric: "Disconnected Systems",
      title: "The Workflow Deficit",
      subtitle: "Manual processes drain resources",
      description:
        "If your website, customer database, payment gateways, and automated notifications aren't speaking the same language, your engineering team is wasting hours on manual syncing and temporary hotfixes.",
      status: "INEFFICIENT",
      color: "text-[#9B111E]",
    },
  ];

  return (
    <section className="relative py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Subtle Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="container-elixir relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-6">
            // 02. PROBLEM_AWARENESS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight uppercase">
            The Hidden Cost of <br />
            Standard Web Engineering.
          </h2>
          <p className="mt-6 text-zinc-400 max-w-2xl leading-relaxed">
            Most digital systems are built on outdated platforms, resulting in slow load speeds, 
            rigid frameworks, and fragile integrations that quietly bleed business revenue.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {problems.map((item, index) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="
                group
                relative
                rounded-2xl
                border
                border-white/5
                bg-zinc-950/40
                p-8
                flex
                flex-col
                justify-between
                transition-all
                duration-300
                hover:border-zinc-800
                hover:bg-zinc-950/80
              "
            >
              {/* Box Corner Accents */}
              <div className="absolute top-0 right-0 w-8 h-[1px] bg-white/5 group-hover:bg-white/20 transition-colors" />
              <div className="absolute top-0 right-0 w-[1px] h-8 bg-white/5 group-hover:bg-white/20 transition-colors" />

              <div>
                {/* Tech Log Header */}
                <div className="flex items-center justify-between font-mono text-xs text-zinc-500 mb-8">
                  <span>{item.code}</span>
                  <span className={`font-semibold tracking-wider ${item.color}`}>
                    [ STATUS: {item.status} ]
                  </span>
                </div>

                {/* Main Metric Highlight */}
                <div className="text-3xl font-extrabold tracking-tight text-white mb-2 font-mono">
                  {item.metric}
                </div>

                {/* Problem Info */}
                <h3 className="text-xl font-bold text-zinc-100 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <div className="text-xs text-[#9B111E] tracking-wider uppercase font-semibold mt-1 mb-6">
                  {item.subtitle}
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              {/* Status Code Footer */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-zinc-600">
                <span>SYSTEM DIAGNOSIS</span>
                <span className="group-hover:text-zinc-400 transition-colors">INITIATE UPDATE &rarr;</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
