"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Terminal from "../Terminal";
import { ArrowRight, Globe, Layout, Layers, Cpu } from "lucide-react";

export default function TerminalCapabilities() {
  const capabilities = [
    {
      title: "Website Design & Development",
      description:
        "Custom, high-converting digital storefronts designed to establish instant authority, rank on Google, and convert visitors into active clients.",
      href: "/services/website-development",
      icon: Globe,
      badge: "CORE STOREFRONT",
    },
    {
      title: "Web Applications & Portals",
      description:
        "Bespoke operational dashboards, customer portals, and internal workflows engineered to eliminate business bottlenecks.",
      href: "/services/web-applications",
      icon: Layout,
      badge: "CUSTOM SOFTWARE",
    },
    {
      title: "SaaS Product Development",
      description:
        "End-to-end software product engineering with subscription billing, user authentication, and multi-tenant architectures.",
      href: "/services/saas-development",
      icon: Layers,
      badge: "RECURRING REVENUE",
    },
    {
      title: "AI & Workflow Automation",
      description:
        "Practical business automation and intelligent workflows that reduce manual labor, eliminate errors, and accelerate team throughput.",
      href: "/services/ai-automation",
      icon: Cpu,
      badge: "OPERATIONAL SPEED",
    },
  ];

  return (
    <section id="services" className="relative py-28 lg:py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="container-elixir relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-4 font-semibold">
              // 04. CORE CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Digital solutions engineered for real outcomes.
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
              From customer-facing websites to custom web applications and business automation,
              we build technology systems that help companies operate and grow efficiently.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:text-[#9B111E] transition-colors self-start"
          >
            <span>View all 9 service areas &rarr;</span>
          </Link>
        </div>

        {/* Layout Grid: Capabilities Cards + Interactive Architecture Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Side: Modular Capabilities List */}
          <div className="lg:col-span-6 space-y-4">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="
                      group
                      block
                      rounded-2xl
                      border
                      border-white/10
                      bg-zinc-950/40
                      p-6
                      transition-all
                      duration-300
                      hover:border-[#9B111E]/40
                      hover:bg-zinc-950/80
                    "
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9B111E] group-hover:scale-110 transition-transform">
                          <Icon size={16} />
                        </div>
                        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                          {item.badge}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 group-hover:text-[#9B111E] transition-colors">
                        EXPLORE &rarr;
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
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
