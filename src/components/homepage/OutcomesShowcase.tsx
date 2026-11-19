"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectOutcome {
  id: string;
  name: string;
  category: string;
  mainStat: string;
  mainMetric: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  deliverables: string[];
}

const OUTCOMES: ProjectOutcome[] = [
  {
    id: "nova-fitness",
    name: "Nova Fitness",
    category: "Marketing System",
    mainStat: "+142%",
    mainMetric: "Conversion Increase",
    industry: "Fitness & Wellness",
    challenge: "Their previous website lacked a clear value proposition, loaded slowly, and wasn't converting visitors into active gym membership enquiries.",
    solution: "Designed a tailored web experience with optimized schedule bookings and instant page loading.",
    results: [
      "99/100 Mobile PageSpeed score",
      "Sub-1.2s page paint completion",
      "Direct integration with booking CRM",
    ],
    deliverables: ["Custom UX Design", "CRM Integration", "Fast Mobile Loading", "Local SEO"],
  },
  {
    id: "apex-logistics",
    name: "Apex Logistics",
    category: "Enterprise Web Portal",
    mainStat: "+185%",
    mainMetric: "Quote Enquiries",
    industry: "Supply Chain & Logistics",
    challenge: "Required a high-trust digital presence that clearly mapped out complex nationwide shipping routes and captured enterprise quote requests.",
    solution: "Built a customized route plotting visual grid and a streamlined multi-step smart quote builder.",
    results: [
      "5x increase in monthly quote submissions",
      "Uptime SLA at 99.99% under heavy traffic",
      "Automated lead routing to sales desks",
    ],
    deliverables: ["Interactive Quote Builder", "Lead Routing Automation", "Enterprise Security", "Performance Tuning"],
  },
  {
    id: "analytics-pro",
    name: "Analytics Pro",
    category: "Operations Dashboard",
    mainStat: "-40%",
    mainMetric: "Operational Friction",
    industry: "Business Intelligence",
    challenge: "Internal teams had to manually copy-paste business data across multiple spreadsheets to compile week-end analytics reports.",
    solution: "Centralized operations inside a secure real-time dashboard featuring direct database synchronizations and clean charting.",
    results: [
      "Saved 12 operational hours per week",
      "Sub-50ms query speeds under heavy loads",
      "Unified role-based admin permission sets",
    ],
    deliverables: ["Real-Time Dashboard", "Data Synchronization", "Role Access Control", "Automated Reports"],
  },
  {
    id: "client-portal",
    name: "Client Portal",
    category: "SaaS Platform",
    mainStat: "100%",
    mainMetric: "Subscription Automation",
    industry: "Software as a Service",
    challenge: "Managing project invoices, subscriptions, and onboarding manually was slowing client growth and creating operational bottlenecks.",
    solution: "Engineered a secure client portal featuring fully automated invoice tracking, user control systems, and automated PDF delivery.",
    results: [
      "Eliminated 100% of manual billing actions",
      "Reduced onboarding time from days to minutes",
      "Secure user roles using iron-clad authentication",
    ],
    deliverables: ["Automated Subscription Billing", "Onboarding Flow", "Client Portal", "Security Audit"],
  },
];

export default function OutcomesShowcase() {
  const [activeProject, setActiveProject] = useState<ProjectOutcome>(OUTCOMES[0]);

  return (
    <section id="work" className="relative py-32 border-t border-white/5 bg-[#05070B] overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      <div className="container-elixir relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-6">
            // 05. PROOF_OF_OUTCOMES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight uppercase">
            Proof in Numbers.
          </h2>
          <p className="mt-6 text-zinc-400 max-w-2xl leading-relaxed">
            We focus on outcome-driven digital experiences. Explore real projects we have designed 
            to drive conversions, streamline workflows, and unlock business efficiency.
          </p>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Project Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {OUTCOMES.map((project) => {
              const isActive = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className={`
                    w-full text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer
                    ${
                      isActive
                        ? "bg-zinc-950/80 border-[#9B111E]/40 shadow-[0_0_20px_rgba(155,17,30,0.05)]"
                        : "bg-zinc-950/20 border-white/5 hover:border-zinc-800 hover:bg-zinc-950/40"
                    }
                  `}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                        {project.category}
                      </span>
                      <h3 className="font-mono text-lg font-bold text-white uppercase">
                        {project.name}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 font-sans">
                        {project.industry}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className={`font-mono text-xl font-extrabold ${isActive ? "text-[#9B111E]" : "text-zinc-400"}`}>
                        {project.mainStat}
                      </span>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase">
                        {project.mainMetric.split(" ")[0]}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Case Study Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="
                  rounded-3xl
                  border
                  border-white/5
                  bg-zinc-950/40
                  backdrop-blur-sm
                  p-8
                  md:p-10
                  relative
                  overflow-hidden
                "
              >
                {/* Accents */}
                <div className="absolute top-0 left-0 w-8 h-[1px] bg-white/10" />
                <div className="absolute top-0 left-0 w-[1px] h-8 bg-white/10" />

                <div className="flex flex-wrap justify-between items-center gap-4 pb-6 border-b border-white/5">
                  <div>
                    <span className="font-mono text-xs text-zinc-500 uppercase">// CASE STUDY</span>
                    <h3 className="text-3xl font-black tracking-tight text-white mt-1">
                      {activeProject.name}
                    </h3>
                  </div>
                  <div className="text-left md:text-right">
                    <div className="text-4xl font-black text-[#9B111E] text-glow-ruby font-mono">
                      {activeProject.mainStat}
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase font-semibold">
                      {activeProject.mainMetric}
                    </span>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {/* Challenge */}
                  <div>
                    <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      THE CHALLENGE
                    </span>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed font-normal">
                      {activeProject.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      THE SOLUTION
                    </span>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed font-normal">
                      {activeProject.solution}
                    </p>
                  </div>

                  {/* Results */}
                  <div>
                    <span className="font-mono text-[10px] tracking-wider text-[#9B111E] uppercase font-bold">
                      VERIFIABLE OUTCOMES
                    </span>
                    <ul className="mt-3 space-y-2">
                      {activeProject.results.map((result, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-zinc-200">
                          <span className="text-[#9B111E] font-bold select-none">•</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables Scope */}
                  <div className="pt-6 border-t border-white/5">
                    <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      DELIVERED SCOPE
                    </span>
                    <div className="flex flex-wrap gap-2 mt-3 font-mono text-[10px]">
                      {activeProject.deliverables.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded bg-zinc-900 border border-white/5 text-zinc-400 uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
