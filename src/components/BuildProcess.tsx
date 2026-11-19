export default function BuildProcess() {
    return (
        <section
            id="process"
            className="relative py-32 overflow-hidden"
        >
            <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

            <div className="container-elixir relative z-10">

                <div className="grid lg:grid-cols-12 gap-20">

                    {/* LEFT SIDE */}
                    <div className="lg:col-span-4">

                        <div className="font-mono text-xs tracking-[0.25em] text-ruby-red uppercase mb-6">
              // BUILD_PROCESS
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                            From idea to impact.
                            <br />
                            Engineered to perfection.
                        </h2>

                        <p className="mt-8 text-zinc-400 leading-relaxed max-w-md">
                            Every project follows a structured path from discovery
                            to deployment, ensuring clarity, quality, and measurable
                            results at every stage.
                        </p>

                        {/* Status Bar */}

                        <div className="mt-20 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl px-6 py-5">

                            <div className="flex items-center gap-6 font-mono text-sm">

                                <div className="flex items-center gap-3">
                                    <span className="h-2.5 w-2.5 rounded-full bg-ruby-red animate-pulse" />
                                    <span className="text-zinc-400">
                                        PROCESS STATUS
                                    </span>
                                </div>

                                <span className="text-zinc-700">|</span>

                                <span className="text-ruby-red">
                                    ACTIVE
                                </span>

                                <span className="text-ruby-red">
                  //
                                </span>

                                <span className="text-zinc-400">
                                    SYSTEM ONLINE
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="lg:col-span-8 relative min-h-[900px]">

                        {/* Circuit Lines */}

                        <div className="absolute z-0 left-[180px] top-[20px] w-[3px] h-[260px] bg-ruby-red shadow-[0_0_20px_rgba(155,17,30,0.9)]" />

                        <div className="absolute z-0 left-[180px] top-[280px] w-[500px] h-[3px] bg-ruby-red shadow-[0_0_20px_rgba(155,17,30,0.9)]" />

                        <div className="absolute z-0 left-[680px] top-[280px] w-[3px] h-[280px] bg-ruby-red shadow-[0_0_20px_rgba(155,17,30,0.9)]" />

                        <div className="absolute z-0 left-[180px] top-[560px] w-[500px] h-[3px] bg-ruby-red shadow-[0_0_20px_rgba(155,17,30,0.9)]" />

                        <div className="absolute left-[180px] top-[560px] w-[3px] h-[180px] bg-ruby-red shadow-[0_0_20px_rgba(155,17,30,0.9)]" />

                        <div className="absolute left-[180px] top-[740px] w-[700px] h-[3px] bg-ruby-red shadow-[0_0_20px_rgba(155,17,30,0.9)]" />

                        {/* DISCOVER */}

                        <div className="absolute top-20 left-56">

                            <div className="relative z-50 font-mono text-ruby-red text-3xl mb-4">
                                01
                            </div>

                            <div className="relative z-30 w-[420px] rounded-3xl border border-ruby-red/40 bg-black/80 p-8 shadow-[0_0_30px_rgba(155,17,30,0.12)]">

                                <h3 className="text-3xl font-semibold mb-4">
                                    DISCOVER
                                </h3>

                                <p className="text-zinc-400 leading-relaxed">
                                    We dive deep into your goals, users,
                                    and market to define a clear direction.
                                </p>

                            </div>

                        </div>

                        {/* DESIGN */}

                        <div className="absolute top-[360px] right-0">

                            <div className="relative z-50 font-mono text-ruby-red text-3xl mb-4">
                                02
                            </div>

                            <div className="relative z-30 w-[420px] rounded-3xl border border-ruby-red/40 bg-black/80 p-8 shadow-[0_0_30px_rgba(155,17,30,0.12)]">

                                <h3 className="text-3xl font-semibold mb-4">
                                    DESIGN
                                </h3>

                                <p className="text-zinc-400 leading-relaxed">
                                    We craft intuitive interfaces,
                                    seamless experiences, and thoughtful systems.
                                </p>

                            </div>

                        </div>

                        {/* BUILD */}

                        <div className="absolute top-[470px] left-0">

                            <div className="relative z-50 font-mono text-ruby-red text-3xl mb-4">
                                03
                            </div>

                            <div className="relative z-30 w-[420px] rounded-3xl border border-ruby-red/40 bg-black/80 p-8 shadow-[0_0_30px_rgba(155,17,30,0.12)]">

                                <h3 className="text-3xl font-semibold mb-4">
                                    BUILD
                                </h3>

                                <p className="text-zinc-400 leading-relaxed">
                                    We engineer scalable, secure,
                                    and high-performance systems with precision.
                                </p>

                            </div>

                        </div>

                        {/* LAUNCH */}

                        <div className="absolute top-[720px] left-[380px]">

                            <div className="relative z-50 font-mono text-ruby-red text-3xl mb-4">
                                04
                            </div>

                            <div className="relative z-30 w-[420px] rounded-3xl border border-ruby-red/40 bg-black/80 p-8 shadow-[0_0_30px_rgba(155,17,30,0.12)]">

                                <h3 className="text-3xl font-semibold mb-4">
                                    LAUNCH
                                </h3>

                                <p className="text-zinc-400 leading-relaxed">
                                    We deploy, optimize, and support
                                    your product for long-term success.
                                </p>

                            </div>

                        </div>

                        {/* Nodes */}

                        <div className="absolute z-40 left-[170px] top-[10px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 left-[170px] top-[190px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 left-[670px] top-[270px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 left-[670px] top-[430px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 left-[170px] top-[550px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 left-[320px] top-[730px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 left-[470px] top-[790px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />
                        <div className="absolute z-40 right-[10px] bottom-[150px] h-6 w-6 rounded-full border-4 border-ruby-red glow-ruby-red" />

                    </div>

                </div>

            </div>
        </section>
    );
}