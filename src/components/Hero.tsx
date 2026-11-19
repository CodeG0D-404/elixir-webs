"use client";

import HeroCanvas from "./hero3d/HeroCanvas";
import HeroVisual from "./hero3d/HeroVisual";

export default function Hero() {
  return (
    <section className="relative h-[calc(100vh-100px)] min-h-[620px] overflow-hidden bg-black text-white">
      {/* Background Grids */}
      <div className="absolute inset-0 bg-dot-pattern pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="hero-grid-fade" />

      {/* Full screen interactive Canvas background */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>

      {/* Ruby Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-ruby-red/5 blur-3xl pointer-events-none" />

      {/* Foreground contents */}
      <div className="container-elixir h-full relative z-10 pointer-events-none">
        <div className="h-full flex items-center pt-4 lg:pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
            
            {/* Left Side (Text & Interactive Elements) */}
            <div className="lg:col-span-6 pointer-events-auto">
              {/* Label */}
              <div className="font-mono text-xs tracking-[0.25em] text-ruby-red text-glow-ruby uppercase mb-8">
                // ELIXIR_WEBS_v2.0
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tight leading-[0.92]">
                INNOVATION
                <br />
                AT WORK
              </h1>

              {/* Subheading */}
              <div className="mt-6">
                <h2 className="text-xl md:text-2xl text-zinc-200">
                  Your vision. Engineered into reality.
                </h2>
              </div>

              {/* Description */}
              <p className="mt-6 max-w-lg text-zinc-400 leading-relaxed">
                From websites and dashboards to AI automation
                and SaaS platforms, we build digital systems
                that help businesses move faster and grow smarter.
              </p>

              {/* CTA */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  className="
                    px-6 py-3
                    bg-white
                    text-black
                    font-medium
                    rounded-lg
                    transition
                    cursor-pointer
                    hover:opacity-90
                  "
                >
                  START PROJECT
                </button>

                <button
                  className="
                    px-6 py-3
                    border border-white/10
                    rounded-lg
                    text-zinc-300
                    transition
                    cursor-pointer
                    hover:border-ruby-red
                    hover:text-white
                  "
                >
                  VIEW WORK
                </button>
              </div>

              {/* Stats */}
              <div className="mt-10 border-t border-white/10 pt-8">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="font-mono text-3xl md:text-4xl font-bold text-white">
                      150+
                    </div>
                    <div className="mt-2 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                      Projects
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-3xl md:text-4xl font-bold text-white">
                      50+
                    </div>
                    <div className="mt-2 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                      Clients
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-3xl md:text-4xl font-bold text-white">
                      5+
                    </div>
                    <div className="mt-2 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                      Years
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side — Futuristic system dashboard */}
            <div className="lg:col-span-6 h-[400px] lg:h-[600px] pointer-events-none hidden lg:block">
              <HeroVisual />
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
