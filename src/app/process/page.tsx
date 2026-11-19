"use client";

import { useEffect, useRef, useState } from "react";
import ProcessCard from "@/components/ProcessCard";

// Process Step content matching Reference Image 2
const PROCESS_STEPS = [
  {
    step: 1,
    title: "Discover & Understand",
    description:
      "We dive deep into your business, audience, and goals to uncover opportunities and define the right digital strategy.",
  },
  {
    step: 2,
    title: "Plan & Strategize",
    description:
      "We map out the structure, user flow, wireframes, and technical specifications that align with your business goals and maximize impact.",
  },
  {
    step: 3,
    title: "Design & Prototype",
    description:
      "We craft intuitive interfaces and interactive high-fidelity prototypes that bring your vision to life and validate the experience early.",
  },
  {
    step: 4,
    title: "Build & Develop",
    description:
      "We turn blueprints into high-performing, scalable, and secure digital solutions engineered for reliability and conversion.",
  },
  {
    step: 5,
    title: "Test & Refine",
    description:
      "We rigorously test every detail for performance, security, speed, usability, and responsive compatibility to ensure a flawless experience.",
  },
  {
    step: 6,
    title: "Launch & Grow",
    description:
      "We deploy with precision, optimize SEO metadata, and continue to support, analyze, and scale your digital systems as your business grows.",
  },
];

// Helper component for decorative background motherboard components
function PCBCapacitor({ className }: { className: string }) {
  return (
    <div className={`absolute flex items-center justify-center pointer-events-none select-none z-0 ${className}`}>
      {/* Cylindrical electrolytic capacitor top view */}
      <div className="w-5 h-5 rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center shadow-[0_3px_6px_rgba(0,0,0,0.5)]">
        <div className="w-[17px] h-[17px] rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center">
          <div className="w-3.5 h-[1.5px] bg-zinc-700 rotate-45 absolute" />
          <div className="w-3.5 h-[1.5px] bg-zinc-700 -rotate-45 absolute" />
        </div>
      </div>
      {/* Lead pads */}
      <div className="absolute w-[28px] h-2 bg-zinc-900/50 border border-zinc-700/30 rounded-full -z-10" />
    </div>
  );
}

function PCBVia({ className, active }: { className: string; active?: boolean }) {
  return (
    <div className={`absolute pointer-events-none select-none z-0 ${className}`}>
      <div className={`w-3 h-3 rounded-full border-2 bg-black flex items-center justify-center transition-all duration-700 ${active ? 'border-blue-400 shadow-[0_0_8px_rgba(0,210,255,0.7)]' : 'border-zinc-700'}`}>
        <div className={`w-1 h-1 rounded-full transition-colors duration-700 ${active ? 'bg-blue-400' : 'bg-zinc-700'}`} />
      </div>
    </div>
  );
}

export default function ProcessPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll position to determine power-up animations
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // Calculate active scroll range relative to viewport
      const containerTop = rect.top + scrollTop;
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      // Starts powering when timeline enters 25% of viewport
      const startScroll = containerTop - viewportHeight * 0.4;
      // Fully powers when last step is 80% through the fold
      const endScroll = containerTop + containerHeight - viewportHeight * 0.85;
      
      const currentScroll = scrollTop;
      const progress = Math.max(0, Math.min(1, (currentScroll - startScroll) / (endScroll - startScroll)));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initial execution
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine active steps based on dynamic scroll progression thresholds
  const isStepActive = (step: number) => {
    const thresholds = [0.12, 0.28, 0.44, 0.60, 0.76, 0.88];
    return scrollProgress >= thresholds[step - 1];
  };

  // Determine trace draw percentage for branch lines
  const getBranchProgress = (step: number) => {
    // Defines morph start and end intervals per step
    const ranges = [
      { start: 0.04, end: 0.12 },
      { start: 0.2, end: 0.28 },
      { start: 0.36, end: 0.44 },
      { start: 0.52, end: 0.60 },
      { start: 0.68, end: 0.76 },
      { start: 0.82, end: 0.88 },
    ];
    const { start, end } = ranges[step - 1];
    if (scrollProgress <= start) return 0;
    if (scrollProgress >= end) return 1;
    return (scrollProgress - start) / (end - start);
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-zinc-100 selection:bg-blue-500/30 selection:text-white flex flex-col font-sans overflow-hidden">
      
      {/* BACKGROUND DECORATIVE GRID PATTERNS & GLOWS */}
      <div className="fixed inset-0 bg-dot-pattern opacity-[0.06] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none z-0" />
      {/* Huge ambient neon motherboard backglows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/5 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-2/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 blur-[180px] rounded-full pointer-events-none z-0" />

      {/* HERO SECTION (Reference Image 1) */}
      <section className="relative min-h-[92vh] flex flex-col justify-center items-center pt-24 pb-16 z-10 px-4 md:px-8 border-b border-white/5">
        
        {/* OUR PROCESS badge with subtle breath glow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 font-mono text-[10px] tracking-[0.25em] uppercase mb-8 shadow-[0_0_12px_rgba(0,210,255,0.15)] animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
          // OUR PROCESS
        </div>

        {/* Large Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight text-center leading-[0.95] mb-8">
          A Smarter Process.
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-300 bg-clip-text text-transparent">
            Built Around You.
          </span>
        </h1>

        {/* Supporting description */}
        <p className="max-w-xl text-center text-zinc-400 text-sm md:text-base leading-relaxed mb-16">
          We combine strategy, design, and technology to deliver digital experiences that drive real results.
        </p>

        {/* Central Circuit & Floating Motherboard Chip */}
        <div className="relative w-full max-w-lg flex flex-col items-center">
          
          {/* Main Central Processor (CPU Chip) */}
          <div className="relative w-44 h-44 bg-[#080d17] border-2 border-blue-500/40 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(0,210,255,0.22)] z-20 hover:border-blue-400 hover:shadow-[0_0_50px_rgba(0,210,255,0.3)] transition-all duration-500">
            {/* SMT Details / capacitor mockups around CPU chip edges */}
            <div className="absolute -top-3 left-4 w-2 h-3 bg-zinc-700" />
            <div className="absolute -top-3 left-12 w-2 h-3 bg-zinc-700" />
            <div className="absolute -top-3 right-4 w-2 h-3 bg-zinc-700" />
            <div className="absolute -bottom-3 left-4 w-2 h-3 bg-zinc-700" />
            <div className="absolute -bottom-3 right-4 w-2 h-3 bg-zinc-700" />

            {/* Silver Heat Spreader */}
            <div className="w-[140px] h-[140px] border border-zinc-700 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 rounded-xl flex flex-col items-center justify-center shadow-inner">
              <span className="font-mono text-zinc-300 text-xs tracking-[0.25em] uppercase font-bold">ELIXIR</span>
              <div className="h-px w-10 bg-blue-500/30 my-2" />
              <span className="font-mono text-blue-400 text-[9px] tracking-wider">CORE PROCESS v2.0</span>
            </div>

            {/* Glowing active core backing shadow */}
            <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-2xl pointer-events-none" />
          </div>

          {/* Hero SVG PCB Trace Network branching out from CPU */}
          <svg className="absolute w-[800px] h-[400px] -top-16 pointer-events-none -z-10 opacity-70">
            {/* Left branch */}
            <path d="M 240 180 L 140 180 L 80 120" stroke="#162035" strokeWidth="2.5" fill="none" />
            <path d="M 240 180 L 140 180 L 80 120" stroke="#00D2FF" strokeWidth="2.5" fill="none" strokeDasharray="300" strokeDashoffset="0" style={{ filter: "drop-shadow(0 0 6px rgba(0, 210, 255, 0.6))" }} />
            
            <path d="M 240 210 L 100 210 L 60 250" stroke="#162035" strokeWidth="2.5" fill="none" />
            
            {/* Right branch */}
            <path d="M 260 180 L 360 180 L 420 120" stroke="#162035" strokeWidth="2.5" fill="none" />
            <path d="M 260 180 L 360 180 L 420 120" stroke="#00D2FF" strokeWidth="2.5" fill="none" strokeDasharray="300" strokeDashoffset="0" style={{ filter: "drop-shadow(0 0 6px rgba(0, 210, 255, 0.6))" }} />

            <path d="M 260 210 L 400 210 L 440 250" stroke="#162035" strokeWidth="2.5" fill="none" />

            {/* Main Central Trunk Trace running straight down towards bottom */}
            <path d="M 250 260 L 250 400" stroke="#162035" strokeWidth="3" fill="none" />
            {/* Electric pulsing trunk overlay drawing down the screen */}
            <path
              d="M 250 260 L 250 400"
              stroke="#00D2FF"
              strokeWidth="3.5"
              fill="none"
              style={{
                filter: "drop-shadow(0 0 8px rgba(0, 210, 255, 0.9))",
              }}
            />
          </svg>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-auto flex flex-col items-center gap-3">
          <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 uppercase">
            Scroll to Power the Process
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-zinc-800 flex justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-blue-400 animate-bounce" />
          </div>
        </div>

      </section>

      {/* CONTINUOUS PCB PROCESS BODY */}
      <section
        ref={containerRef}
        className="relative py-28 px-4 md:px-8 max-w-6xl mx-auto w-full z-10"
      >
        {/* Background PCB Details (Capacitors, Vias) for immersive motherboard feel */}
        <PCBCapacitor className="top-12 right-24" />
        <PCBCapacitor className="top-[35%] left-10" />
        <PCBCapacitor className="bottom-20 right-16" />
        <PCBVia className="top-24 left-36" active={scrollProgress > 0.15} />
        <PCBVia className="top-[45%] right-36" active={scrollProgress > 0.5} />
        <PCBVia className="bottom-44 left-24" active={scrollProgress > 0.8} />

        {/* Dynamic Motherboard Trace Bus (Vertical timeline trunk on the left) */}
        {/* On desktop: runs down the left at x=40px, on mobile at x=16px */}
        <div className="absolute left-4 md:left-[80px] top-0 bottom-0 w-[40px] pointer-events-none z-0">
          
          {/* Base inactive copper paths (Background) */}
          <svg className="w-full h-full" fill="none">
            {/* 4 parallel bus lines */}
            <line x1="10" y1="0" x2="10" y2="100%" stroke="#111624" strokeWidth="2" />
            <line x1="18" y1="0" x2="18" y2="100%" stroke="#111624" strokeWidth="2" />
            <line x1="26" y1="0" x2="26" y2="100%" stroke="#111624" strokeWidth="2" />
            <line x1="34" y1="0" x2="34" y2="100%" stroke="#111624" strokeWidth="2" />
          </svg>

          {/* Active glowing electric neon lines bound to scroll height */}
          <div
            className="absolute top-0 bottom-0 w-full overflow-hidden transition-all duration-200"
            style={{
              height: `${scrollProgress * 100}%`,
            }}
          >
            <svg className="w-full h-screen min-h-full" fill="none">
              <line
                x1="10"
                y1="0"
                x2="10"
                y2="100%"
                stroke="#00D2FF"
                strokeWidth="2"
                style={{ filter: "drop-shadow(0 0 5px rgba(0, 210, 255, 0.75))" }}
              />
              <line
                x1="18"
                y1="0"
                x2="18"
                y2="100%"
                stroke="#00D2FF"
                strokeWidth="2.2"
                style={{ filter: "drop-shadow(0 0 6px rgba(0, 210, 255, 0.8))" }}
              />
              <line
                x1="26"
                y1="0"
                x2="26"
                y2="100%"
                stroke="#00D2FF"
                strokeWidth="2.2"
                style={{ filter: "drop-shadow(0 0 6px rgba(0, 210, 255, 0.8))" }}
              />
              <line
                x1="34"
                y1="0"
                x2="34"
                y2="100%"
                stroke="#00D2FF"
                strokeWidth="2"
                style={{ filter: "drop-shadow(0 0 5px rgba(0, 210, 255, 0.75))" }}
              />
            </svg>
          </div>
        </div>

        {/* Process Cards Column */}
        {/* Desktop left padding offsets cards to sit next to the vertical bus */}
        <div className="pl-12 md:pl-[160px] space-y-24 relative">
          
          {PROCESS_STEPS.map((step) => {
            const active = isStepActive(step.step);
            const branchDraw = getBranchProgress(step.step);

            return (
              <div key={step.step} className="relative">
                
                {/* Horizontal branch trace plugging from the bus into the left card edge */}
                {/* Computes dynamic drawing progress from the bus to the card */}
                <div className="absolute left-[-48px] md:left-[-80px] top-[48px] md:top-[64px] w-[48px] md:w-[80px] h-[30px] pointer-events-none z-0">
                  <svg className="w-full h-full" fill="none">
                    {/* Base copper traces (90-degree bend layout) */}
                    {/* Maps path: starting from bus (left) -> bending -> plugging into card (right) */}
                    <path
                      d="M 0 10 L 20 10 L 20 20 L 80 20"
                      stroke="#111624"
                      strokeWidth="2"
                      strokeLinejoin="miter"
                    />
                    
                    {/* Active glowing electric blue trace overlay */}
                    <path
                      d="M 0 10 L 20 10 L 20 20 L 80 20"
                      stroke="#00D2FF"
                      strokeWidth="2.5"
                      strokeLinejoin="miter"
                      strokeDasharray="120"
                      strokeDashoffset={120 * (1 - branchDraw)}
                      style={{
                        filter: "drop-shadow(0 0 6px rgba(0, 210, 255, 0.8))",
                        transition: "stroke-dashoffset 0.1s ease-out",
                      }}
                    />
                  </svg>

                  {/* Pulsing energy dot zipping along the branch trace to power the chip */}
                  {active && branchDraw > 0.05 && branchDraw < 0.95 && (
                    <div
                      className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#00d2ff] pointer-events-none"
                      style={{
                        left: `${branchDraw * 85}%`,
                        top: branchDraw < 0.3 ? "6px" : branchDraw < 0.6 ? "12px" : "16px",
                      }}
                    />
                  )}
                </div>

                {/* Solder SMT resistor details physically connecting traces to chip border */}
                <div className="absolute left-[-8px] top-[44px] md:top-[60px] w-2 h-4 border border-zinc-700 bg-zinc-800 rounded-sm pointer-events-none z-10" />

                {/* The Process Card Microchip Component */}
                <ProcessCard
                  step={step.step}
                  title={step.title}
                  description={step.description}
                  isActive={active}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* CONVERSION CTA ENVIRONMENT (Seamles continuous motherboard exit) */}
      <section className="relative py-28 z-10 text-center px-4 border-t border-white/5 bg-[#030509]/60">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to boot up your project?
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
            Connect with our engineering digital studio to power your brand with modern scalable digital systems.
          </p>
          <a
            href="#contact"
            className="
              inline-flex items-center justify-center
              px-8 py-4 rounded-lg bg-blue-500 text-white font-semibold text-sm
              shadow-[0_0_20px_rgba(0,210,255,0.25)] transition-all duration-300
              hover:bg-blue-400 hover:shadow-[0_0_30px_rgba(0,210,255,0.4)]
              hover:-translate-y-0.5
            "
          >
            INITIALIZE SYSTEM
          </a>
        </div>
      </section>
    </div>
  );
}
