export default function SystemCapabilities() {
    const capabilities = [
        {
            title: "WEBSITES",
            description:
                "Marketing websites, landing pages, and digital experiences built to establish trust and drive growth.",
        },
        {
            title: "DASHBOARDS",
            description:
                "Internal tools, analytics, and management systems that bring clarity to business operations.",
        },
        {
            title: "AI AUTOMATION",
            description:
                "Intelligent workflows and integrations that eliminate repetitive work and increase efficiency.",
        },
        {
            title: "SAAS PRODUCTS",
            description:
                "Scalable software platforms designed for growth, subscriptions, and long-term expansion.",
        },
    ];

    return (<section
        id="services"
        className="relative py-32 border-t border-white/5"
    > <div className="container-elixir">

            {/* Section Header */}
            <div className="max-w-3xl">

                <div className="font-mono text-xs tracking-[0.25em] text-[#9B111E] uppercase mb-6">
        // SYSTEM_CAPABILITIES
                </div>

                <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                    Digital systems engineered for modern businesses.
                </h2>

                <p className="mt-6 text-zinc-400 max-w-2xl leading-relaxed">
                    From customer-facing experiences to internal operations,
                    we build software that helps businesses move faster,
                    operate smarter, and scale with confidence.
                </p>

            </div>

            {/* Cards */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">

                {capabilities.map((item) => (
                    <div
                        key={item.title}
                        className="
            group
            rounded-2xl
            border
            border-white/10
            bg-zinc-950/40
            p-8
            transition-all
            duration-300
            hover:border-[#9B111E]
            hover:-translate-y-1
          "
                    >

                        <div className="font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase mb-6">
                            {item.title}
                        </div>

                        <p className="text-zinc-300 leading-relaxed">
                            {item.description}
                        </p>

                        <div className="mt-8 font-mono text-xs tracking-[0.15em] text-[#9B111E]">
                            [ MODULE READY ]
                        </div>

                    </div>
                ))}

            </div>

        </div>
    </section>


    );
}
