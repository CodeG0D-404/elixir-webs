"use client";

import { motion } from "framer-motion";

const LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture Blueprint",
    subtitle: "Aligning on business goals and requirements",
    description:
      "We analyze your business model, customer journeys, and technical bottlenecks to create a comprehensive blueprint and milestone schedule before building begins.",
  },
  {
    step: "02",
    title: "Interface & Experience Design",
    subtitle: "Custom visual craft and conversion pathways",
    description:
      "We design pixel-perfect layouts using Inter typography, generous whitespace, and minimal UI elements — reviewed and refined with your team.",
  },
  {
    step: "03",
    title: "Modern Full-Stack Engineering",
    subtitle: "Clean code with Next.js and TypeScript",
    description:
      "We build your platform with modern server components, zero template bloat, sub-2s speed optimization, and robust API integrations.",
  },
  {
    step: "04",
    title: "Quality Assurance & Performance Audit",
    subtitle: "Cross-device, accessibility, and SEO validation",
    description:
      "Every page is stress-tested across mobile, tablet, and desktop viewports, verifying 95+ Core Web Vitals scores and rock-solid reliability.",
  },
  {
    step: "05",
    title: "Deployment & Ongoing Support",
    subtitle: "Smooth launch and continuous technology partnership",
    description:
      "We handle edge CDN deployment, analytics tracking, and DNS routing with zero downtime, followed by active post-launch support and warranty.",
  },
];

export default function Lifecycle() {
  return (
    <section id="process" className="relative py-28 lg:py-32 border-t border-white/5 bg-black overflow-hidden">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      {/* Ruby glow accent in the bottom right corner */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#9B111E]/5 blur-[150px] pointer-events-none" />

      <div className="container-elixir relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-4 font-semibold">
            {"// 06. OUR PROCESS"}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            A disciplined path from concept to production.
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
            We follow a structured engineering lifecycle combining creative design with
            procedural rigor to guarantee transparent progress and reliable execution.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connection Track Line */}
          <div className="absolute left-[30px] md:left-1/2 top-4 bottom-4 w-[1px] bg-zinc-800" />
          
          {/* Moving Laser Dot indicator along the line */}
          <div className="absolute left-[30px] md:left-1/2 top-4 -translate-x-[2.5px] w-[6px] h-24 rounded-full bg-gradient-to-b from-[#9B111E] to-transparent animate-pulse" />

          {/* Steps */}
          <div className="space-y-12 sm:space-y-16">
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
                    <div className="w-1.5 h-1.5 rounded-full bg-[#9B111E]" />
                  </div>

                  {/* Left Side: Empty block for Desktop alignment */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Right Side: Step Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="
                      w-full
                      md:w-1/2
                      pl-14
                      md:pl-0
                      md:px-10
                      flex
                      flex-col
                    "
                  >
                    <div
                      className="
                        group
                        p-6 sm:p-8
                        rounded-2xl
                        border
                        border-white/10
                        bg-zinc-950/40
                        hover:border-white/20
                        hover:bg-zinc-950/70
                        transition-all
                        duration-300
                        relative
                      "
                    >
                      {/* Step Number Badge */}
                      <div className="font-mono text-2xl sm:text-3xl font-black text-[#9B111E]/40 group-hover:text-[#9B111E] transition-colors mb-2">
                        {item.step}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {item.title}
                      </h3>
                      
                      <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase mt-1 mb-3">
                        {"// "}{item.subtitle}
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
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
