"use client";

import { useEffect, useState } from "react";

type ProfileKey =
    | "diy"
    | "freelancer"
    | "agency"
    | "elixir";

interface Profile {
    title: string;
    subtitle: string;

    bestFor: string[];

    advantages: string[];

    tradeoffs: string[];

    overall: string;
}

interface ComparisonRow {
    label: string;

    diy: string;

    freelancer: string;

    agency: string;

    elixir: string;
}

const comparisonRows: ComparisonRow[] = [
    {
        label: "Planning",
        diy: "✕",
        freelancer: "△",
        agency: "✓",
        elixir: "✓",
    },

    {
        label: "Custom Design",
        diy: "✕",
        freelancer: "△",
        agency: "✓",
        elixir: "✓",
    },

    {
        label: "Performance",
        diy: "✕",
        freelancer: "△",
        agency: "✓",
        elixir: "✓",
    },

    {
        label: "AI Ready",
        diy: "✕",
        freelancer: "✕",
        agency: "△",
        elixir: "✓",
    },

    {
        label: "Scalability",
        diy: "✕",
        freelancer: "△",
        agency: "✓",
        elixir: "✓",
    },

    {
        label: "Business Strategy",
        diy: "✕",
        freelancer: "△",
        agency: "△",
        elixir: "✓",
    },

    {
        label: "Documentation",
        diy: "✕",
        freelancer: "△",
        agency: "△",
        elixir: "✓",
    },

    {
        label: "Long-Term Support",
        diy: "✕",
        freelancer: "△",
        agency: "△",
        elixir: "✓",
    },
];

const profiles: Record<ProfileKey, Profile> = {
    diy: {
        title: "DIY",

        subtitle: "Build it yourself",

        bestFor: [
            "Learning new skills",
            "Personal projects",
            "Very small businesses",
        ],

        advantages: [
            "Lowest upfront cost",
            "Complete control",
            "Freedom to experiment",
        ],

        tradeoffs: [
            "Requires significant time investment",
            "Managing hosting, security and updates yourself",
            "Multiple subscriptions and services to coordinate",
            "Performance and scalability depend on your experience",
            "Maintenance continues long after launch",
        ],

        overall:
            "A good choice when your goal is learning or experimentation rather than rapid business growth.",
    },

    freelancer: {
        title: "Freelancer",

        subtitle: "Independent specialist",

        bestFor: [
            "Landing pages",
            "Small business websites",
            "Quick MVPs",
        ],

        advantages: [
            "Direct communication",
            "Flexible workflow",
            "Usually faster decisions",
        ],

        tradeoffs: [
            "Capacity depends on one person",
            "Availability may vary",
            "Specialized skills may require additional freelancers",
            "Support depends on individual availability",
        ],

        overall:
            "Excellent for focused projects with limited scope and shorter timelines.",
    },

    agency: {
        title: "Traditional Agency",

        subtitle: "Marketing & development",

        bestFor: [
            "Established brands",
            "Marketing campaigns",
            "Large organizations",
        ],

        advantages: [
            "Dedicated teams",
            "Structured delivery process",
            "Strong branding expertise",
        ],

        tradeoffs: [
            "More communication layers",
            "Longer approval cycles",
            "Technology capabilities vary",
            "Less flexibility for rapid iterations",
        ],

        overall:
            "Well suited for organizations needing larger teams and structured project delivery.",
    },

    elixir: {
        title: "Elixir",

        subtitle: "Digital Engineering Partner",

        bestFor: [
            "Growing businesses",
            "Custom software",
            "AI automation",
            "Long-term digital products",
        ],

        advantages: [
            "Strategy before development",
            "Custom engineering",
            "Performance-first mindset",
            "Direct collaboration",
            "One team for websites, SaaS and AI",
            "Built to evolve with your business",
        ],

        tradeoffs: [
            "Requires a discovery phase",
            "Focused on long-term value rather than quick templates",
        ],

        overall:
            "Built for businesses looking for a long-term technology partner instead of a one-off project.",
    },
};

export default function WhyElixir() {
    const [selected, setSelected] =
        useState<ProfileKey>("elixir");

    const [loading, setLoading] =
        useState(false);

    const [terminalLine, setTerminalLine] =
        useState("> profile loaded.");

    useEffect(() => {
        setLoading(true);

        setTerminalLine(
            `> loading profile: ${profiles[selected].title.toLowerCase()}...`
        );

        const timer = setTimeout(() => {
            setLoading(false);

            setTerminalLine("> profile loaded.");
        }, 350);

        return () => clearTimeout(timer);
    }, [selected]);

    const profile = profiles[selected];

    return (
        <section
            id="why-elixir"
            className="relative py-32 overflow-hidden"
        >
            <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

            <div className="container-elixir relative z-10">

                {/* Header */}

                <div className="max-w-3xl">

                    <div className="font-mono text-xs tracking-[0.25em] text-ruby-red uppercase mb-6">
            // WHY_ELIXIR
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                        We don't just build websites.
                        <br />
                        We engineer digital systems.
                    </h2>

                    <p className="mt-8 text-zinc-400 leading-relaxed text-lg">
                        Not every business needs Elixir.
                        But every business deserves to understand its options.
                    </p>

                </div>

                {/* Compare Label */}

                <div className="mt-20 text-center">

                    <p className="font-mono text-sm tracking-wider text-zinc-500">
                        CLICK ANY OPTION TO COMPARE
                    </p>

                </div>

                {/* Profile Selector */}

                <div className="mt-8 flex justify-center">

                    <div className="inline-flex rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl p-2 gap-2">

                        {(
                            [
                                ["diy", "DIY"],
                                ["freelancer", "Freelancer"],
                                ["agency", "Traditional Agency"],
                                ["elixir", "Elixir"],
                            ] as const
                        ).map(([key, label]) => (
                            <button
                                key={key}
                                onClick={() => setSelected(key)}
                                className={`
                  px-6
                  py-3
                  rounded-lg
                  font-mono
                  text-sm
                  transition-all
                  duration-300
                  ${selected === key
                                        ? "bg-ruby-red text-white shadow-[0_0_20px_rgba(155,17,30,.35)]"
                                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                                    }
                `}
                            >
                                {selected === key ? "● " : ""}
                                {label}
                            </button>
                        ))}

                    </div>

                </div>
                <div
                    className={`
    mt-10
    rounded-2xl
    border
    border-white/10
    bg-black/60
    backdrop-blur-xl
    overflow-hidden
    transition-all
    duration-500
    ${loading ? "opacity-40 scale-[0.99]" : "opacity-100 scale-100"}
  `}
                >

                    {/* Header */}

                    <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">

                        <div>

                            <div className="font-mono text-xs tracking-[0.25em] uppercase text-ruby-red">

                                PROFILE

                            </div>

                            <h3 className="mt-2 text-2xl font-semibold">

                                {profile.title}

                            </h3>

                            <p className="mt-1 text-zinc-500">

                                {profile.subtitle}

                            </p>

                        </div>

                        <div className="rounded-full border border-ruby-red/30 bg-ruby-red/10 px-4 py-2 font-mono text-xs tracking-wider text-ruby-red">

                            ACTIVE

                        </div>

                    </div>

                    {/* Content */}

                    <div className="grid gap-10 p-8 lg:grid-cols-2">

                        {/* Best For */}

                        <div>

                            <h4 className="mb-5 font-mono text-sm tracking-wider text-ruby-red">

                                BEST FOR

                            </h4>

                            <div className="space-y-3">

                                {profile.bestFor.map((item) => (

                                    <div
                                        key={item}
                                        className="flex items-start gap-3"
                                    >

                                        <span className="mt-2 h-2 w-2 rounded-full bg-ruby-red" />

                                        <span className="text-zinc-300">

                                            {item}

                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Advantages */}

                        <div>

                            <h4 className="mb-5 font-mono text-sm tracking-wider text-emerald-400">

                                ADVANTAGES

                            </h4>

                            <div className="space-y-3">

                                {profile.advantages.map((item) => (

                                    <div
                                        key={item}
                                        className="flex items-start gap-3"
                                    >

                                        <span className="text-emerald-400">

                                            ✓

                                        </span>

                                        <span className="text-zinc-300">

                                            {item}

                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Trade-offs */}

                        <div>

                            <h4 className="mb-5 font-mono text-sm tracking-wider text-amber-400">

                                TRADE-OFFS

                            </h4>

                            <div className="space-y-3">

                                {profile.tradeoffs.map((item) => (

                                    <div
                                        key={item}
                                        className="flex items-start gap-3"
                                    >

                                        <span className="text-amber-400">

                                            △

                                        </span>

                                        <span className="text-zinc-300 leading-relaxed">

                                            {item}

                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Overall */}

                        <div>

                            <h4 className="mb-5 font-mono text-sm tracking-wider text-ruby-red">

                                OVERALL

                            </h4>

                            <div className="rounded-xl border border-ruby-red/20 bg-ruby-red/5 p-6">

                                <p className="leading-relaxed text-zinc-300">

                                    {profile.overall}

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Comparison Table */}

                {/* PART 2 STARTS HERE */}
                {/* =======================================================
    COMPARISON MATRIX
======================================================= */}

                <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl">

                    {/* Header */}

                    <div className="grid grid-cols-[2.3fr_repeat(4,1fr)] border-b border-white/10">

                        <div className="px-6 py-4 font-mono text-xs tracking-wider text-zinc-500 uppercase">
                            Capability
                        </div>

                        {(
                            [
                                ["diy", "DIY"],
                                ["freelancer", "Freelancer"],
                                ["agency", "Traditional Agency"],
                                ["elixir", "Elixir"],
                            ] as const
                        ).map(([key, label]) => (

                            <button
                                key={key}
                                onClick={() => setSelected(key)}
                                className={`
          relative
          px-4
          py-4
          border-l
          border-white/10
          font-mono
          text-xs
          tracking-wider
          transition-all
          duration-300

          ${selected === key
                                        ? "bg-ruby-red/10 text-white"
                                        : "text-zinc-500 hover:bg-white/5 hover:text-zinc-200"
                                    }
        `}
                            >

                                {selected === key && (
                                    <div className="absolute inset-x-0 top-0 h-[2px] bg-ruby-red" />
                                )}

                                <div className="flex flex-col items-center gap-2">

                                    <span>
                                        {label}
                                    </span>

                                    {selected === key ? (
                                        <span className="h-2 w-2 rounded-full bg-ruby-red shadow-[0_0_12px_rgba(155,17,30,.9)]" />
                                    ) : (
                                        <span className="h-2 w-2 rounded-full bg-zinc-700" />
                                    )}

                                </div>

                            </button>

                        ))}

                    </div>

                    {/* Rows */}

                    {comparisonRows.map((row, index) => (

                        <div
                            key={row.label}
                            className={`
        grid
        grid-cols-[2.3fr_repeat(4,1fr)]
        ${index !== comparisonRows.length - 1
                                    ? "border-b border-white/5"
                                    : ""
                                }
      `}
                        >

                            {/* Capability */}

                            <div className="px-6 py-5 flex items-center">

                                <span className="font-medium text-zinc-300">
                                    {row.label}
                                </span>

                            </div>

                            {/* DIY */}

                            <button
                                onClick={() => setSelected("diy")}
                                className={`
          flex
          items-center
          justify-center
          border-l
          border-white/5
          py-5
          transition-all
          duration-300

          ${selected === "diy"
                                        ? "bg-ruby-red/10"
                                        : "hover:bg-white/5"
                                    }
        `}
                            >

                                <span
                                    className={`
            text-lg
            font-semibold

            ${row.diy === "✓"
                                            ? "text-emerald-400"

                                            : row.diy === "△"
                                                ? "text-amber-400"

                                                : "text-zinc-600"
                                        }
          `}
                                >
                                    {row.diy}
                                </span>

                            </button>

                            {/* Freelancer */}

                            <button
                                onClick={() => setSelected("freelancer")}
                                className={`
          flex
          items-center
          justify-center
          border-l
          border-white/5
          py-5
          transition-all
          duration-300

          ${selected === "freelancer"
                                        ? "bg-ruby-red/10"
                                        : "hover:bg-white/5"
                                    }
        `}
                            >

                                <span
                                    className={`
            text-lg
            font-semibold

            ${row.freelancer === "✓"
                                            ? "text-emerald-400"

                                            : row.freelancer === "△"
                                                ? "text-amber-400"

                                                : "text-zinc-600"
                                        }
          `}
                                >
                                    {row.freelancer}
                                </span>

                            </button>

                            {/* Agency */}

                            <button
                                onClick={() => setSelected("agency")}
                                className={`
          flex
          items-center
          justify-center
          border-l
          border-white/5
          py-5
          transition-all
          duration-300

          ${selected === "agency"
                                        ? "bg-ruby-red/10"
                                        : "hover:bg-white/5"
                                    }
        `}
                            >

                                <span
                                    className={`
            text-lg
            font-semibold

            ${row.agency === "✓"
                                            ? "text-emerald-400"

                                            : row.agency === "△"
                                                ? "text-amber-400"

                                                : "text-zinc-600"
                                        }
          `}
                                >
                                    {row.agency}
                                </span>

                            </button>

                            {/* Elixir */}

                            <button
                                onClick={() => setSelected("elixir")}
                                className={`
          flex
          items-center
          justify-center
          border-l
          border-white/5
          py-5
          transition-all
          duration-300

          ${selected === "elixir"
                                        ? "bg-ruby-red/10"
                                        : "hover:bg-white/5"
                                    }
        `}
                            >

                                <span
                                    className={`
            text-lg
            font-semibold

            ${row.elixir === "✓"
                                            ? "text-emerald-400"

                                            : row.elixir === "△"
                                                ? "text-amber-400"

                                                : "text-zinc-600"
                                        }
          `}
                                >
                                    {row.elixir}
                                </span>

                            </button>

                        </div>

                    ))}

                </div>

                {/* =======================================================
    PROFILE DETAILS
======================================================= */}




            </div>

        </section>
    );
}