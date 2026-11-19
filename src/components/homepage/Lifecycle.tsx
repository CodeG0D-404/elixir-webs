"use client";

import { motion } from "framer-motion";

const LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "Discovery & Blueprint",
    subtitle: "Understanding business variables",
    description:
      "We dive deep into your existing architecture, customer drop-off data, and operational flows to isolate bottlenecks and model a custom engineering plan.",
  },
  {
    step: "02",
    title: "Custom Prototyping",
    subtitle: "High-fidelity interactive designs",
    description:
      "We prototype high-fidelity, interactive designs using Inter typography, strict grids, and micro-interactions to finalize the visual experience before code begins.",
  },
  {
    step: "03",
    title: "Edge-Compiled Build",
    subtitle: "Clean code & peak performance",
    description:
      "We build your platform using Next.js App Router and serverless architectures. Every page is optimized for edge-delivery, ensuring sub-100ms render speeds.",
  },
  {
    step: "04",
    title: "Vigilant Testing",
    subtitle: "Rigorous quality controls",
    description:
      "We stress-test the product under heavy simulated load, run cross-browser accessibility reviews, and audit search engine rankings to ensure a flawless release.",
  },
  {
    step: "05",
    title: "Precision Deployment",
    subtitle: "CI/CD automated launch",
    description:
      "We deploy to global CDNs (Vercel/AWS Edge) with fully automated CI/CD pathways, clean redirects, and precise SEO markup for instant organic search indexing.",
  },
];

export default function Lifecycle() {
  return (
    <section id="process" className="relative py-32 border-t border-white/5 bg-black overflow-hidden">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      {/* Ruby glow accent in the bottom right corner */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-ruby-red/5 blur-[150px] pointer-events-none" />

      <div className="container-elixir relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-6">
            {"// 06. THE_LIFECYCLE"}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight uppercase">
            Our Engineering Process.
          </h2>
          <p className="mt-6 text-zinc-400 max-w-2xl leading-relaxed">
            From architecture plan to deployment automation, we follow a strict development sequence 
            to guarantee zero errors and peak performance.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connection Track Line */}
          <div className="absolute left-[30px] md:left-1/2 top-4 bottom-4 w-[1px] bg-zinc-800" />
          
          {/* Moving Laser Dot indicator along the line */}
          <div className="absolute left-[30px] md:left-1/2 top-4 -translate-x-[2.5px] w-[6px] h-24 rounded-full bg-gradient-to-b from-[#9B111E] to-transparent animate-pulse" />

          {/* Steps */}
          <div className="space-y-16">
            {LIFECYCLE_STEPS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className={`
                    relative flex flex-col md:flex-row items-stretch
                    ${isEven ? "md:flex-row-reverse" : ""}
                  `}
                >
                  {/* Circle Indicator on the line */}
                  <div className="absolute left-[30px] md:left-1/2 top-2 -translate-x-[5px] md:-translate-x-1.5 w-3.5 h-3.5 rounded-full bg-black border-2 border-zinc-700 flex items-center justify-center z-20">
                    <div className="w-1 h-1 rounded-full bg-zinc-700 hover:bg-[#9B111E] transition-colors" />
                  </div>

                  {/* Left Side: Empty block for Desktop alignment */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Right Side: Step Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="
                      w-full
                      md:w-1/2
                      pl-14
                      md:pl-0
                      md:px-12
                      flex
                      flex-col
                    "
                  >
                    <div
                      className="
                        group
                        p-8
                        rounded-2xl
                        border
                        border-white/5
                        bg-zinc-950/20
                        hover:border-zinc-800
                        hover:bg-zinc-950/60
                        transition-all
                        duration-300
                        relative
                      "
                    >
                      {/* Step Number Badge */}
                      <div className="font-mono text-3xl font-black text-[#9B111E]/40 group-hover:text-[#9B111E] transition-colors mb-2">
                        {item.step}
                      </div>

                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {item.title}
                      </h3>
                      
                      <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase mt-1 mb-4">
                        {"// "}{item.subtitle}
                      </div>

                      <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
