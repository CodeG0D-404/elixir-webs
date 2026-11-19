"use client";

import { motion } from "framer-motion";
import Terminal from "../Terminal";

export default function TerminalCapabilities() {
  const capabilities = [
    {
      title: "WEBSITES",
      description:
        "Marketing platforms and landing page designs crafted to establish instant authority and optimize user conversions.",
      module: "websites",
    },
    {
      title: "DASHBOARDS",
      description:
        "Internal portals, operational pipelines, and real-time visualization widgets that unify business metrics.",
      module: "dashboards",
    },
    {
      title: "AI AUTOMATION",
      description:
        "Secure backend LLM agent endpoints and self-healing system pipelines built to drop manual operations to zero.",
      module: "ai-automation",
    },
    {
      title: "SAAS PLATFORMS",
      description:
        "Multi-tenant subscriber networks, secure client gates, and automated Stripe billing integrations designed for scaling.",
      module: "saas-platforms",
    },
  ];

  return (
    <section id="services" className="relative py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="container-elixir relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-6">
            // 04. SYSTEM_CAPABILITIES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight uppercase">
            Systems We Engineer.
          </h2>
          <p className="mt-6 text-zinc-400 max-w-2xl leading-relaxed">
            From high-converting web platforms to custom SaaS billing portals, we deliver digital 
            infrastructure built to scale your business.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Modular Capabilities List */}
          <div className="lg:col-span-6 space-y-6">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="
                  group
                  rounded-2xl
                  border
                  border-white/5
                  bg-zinc-950/20
                  p-6
                  transition-all
                  duration-300
                  hover:border-zinc-800
                  hover:bg-zinc-950/60
                "
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-[10px] text-zinc-600">// CAP_MODULE_{index + 1}</span>
                  <span className="h-[1px] flex-1 bg-white/5 group-hover:bg-white/10 transition-colors" />
                </div>

                <h3 className="font-mono text-lg font-bold text-white tracking-wide uppercase">
                  {item.title}
                </h3>
                
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed font-normal">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-[#9B111E] font-semibold">
                  <span>[ MODULE ACTIVE ]</span>
                  <span className="text-zinc-600 group-hover:text-zinc-400 transition-colors uppercase">
                    outcome: growth ready
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Side: Interactive Live Code Terminal */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="w-full relative">
              {/* Outer glowing halo background */}
              <div className="absolute inset-0 bg-[#9B111E]/5 rounded-3xl blur-2xl pointer-events-none" />
              <Terminal />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
