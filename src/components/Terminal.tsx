"use client";

import { useEffect, useState } from "react";

type Line = {
    text: string;
    type: "command" | "process" | "success" | "status";
};

const MODULES = [
    {
        command: "npm install websites",
        success: "✓ Websites installed",
        steps: [
            "fetching packages...",
            "building experience...",
            "optimizing assets...",
        ],
    },
    {
        command: "cargo install dashboards",
        success: "✓ Dashboards installed",
        steps: [
            "compiling analytics...",
            "building visualizations...",
        ],
    },
    {
        command: "pip install ai-automation",
        success: "✓ AI Automation installed",
        steps: [
            "loading workflows...",
            "connecting integrations...",
        ],
    },
    {
        command: "pnpm install saas-platforms",
        success: "✓ SaaS Platforms installed",
        steps: [
            "configuring authentication...",
            "creating architecture...",
        ],
    },
    {
        command: "brew install internal-tools",
        success: "✓ Internal Tools installed",
        steps: [
            "preparing environment...",
            "optimizing deployment...",
        ],
    },
];

export default function Terminal() {
    const [lines, setLines] = useState<Line[]>([]);
    const [active, setActive] = useState(true);

    useEffect(() => {
        let mounted = true;

        const sleep = (ms: number) =>
            new Promise((resolve) => setTimeout(resolve, ms));

        const run = async () => {
            while (mounted) {
                const completed: Line[] = [];

                for (const module of MODULES) {
                    if (!mounted) return;

                    setLines([
                        ...completed,
                        {
                            text: `> ${module.command} `,
                            type: "command",
                        },
                    ]);

                    await sleep(700);

                    for (const step of module.steps) {
                        if (!mounted) return;

                        setLines([
                            ...completed,
                            {
                                text: `> ${module.command} `,
                                type: "command",
                            },
                            {
                                text: step,
                                type: "process",
                            },
                        ]);

                        await sleep(650);
                    }

                    completed.push({
                        text: module.success,
                        type: "success",
                    });

                    setLines([...completed]);

                    await sleep(700);
                }

                setLines([
                    ...completed,
                    {
                        text: "System Status: Ready",
                        type: "status",
                    },
                ]);

                await sleep(3000);

                setActive(false);

                await sleep(500);

                setLines([]);

                await sleep(500);

                setActive(true);
            }
        };

        run();

        return () => {
            mounted = false;
        };


    }, []);

    return (<div className="terminal-border overflow-hidden rounded-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
            <span className="font-mono text-sm tracking-wider text-zinc-300">
                ELIXIR OS v2.0.1
            </span>

            <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#9B111E] animate-pulse" />

                <span className="font-mono text-xs tracking-wider text-zinc-500">
                    ACTIVE
                </span>
            </div>
        </div>

        {/* Terminal Body */}
        <div
            className={`
      h-[520px]
      p-6
      transition-opacity
      duration-500
      ${active ? "opacity-100" : "opacity-0"}
    `}
        >
            <div className="font-mono text-sm space-y-4">

                {lines.map((line, index) => {
                    let className = "text-zinc-500";

                    if (line.type === "command") {
                        className = "text-zinc-300";
                    }

                    if (line.type === "process") {
                        className = "text-zinc-500";
                    }

                    if (line.type === "success") {
                        className = "text-green-400 font-semibold";
                    }

                    if (line.type === "status") {
                        className = "text-[#9B111E] font-semibold";
                    }

                    return (
                        <div
                            key={index}
                            className={className}
                        >
                            {line.text}
                        </div>
                    );
                })}

                {lines.length > 0 &&
                    !lines.some(
                        (line) =>
                            line.type === "status"
                    ) && (
                        <span className="inline-block h-4 w-[2px] bg-[#9B111E] animate-cursor-blink" />
                    )}

            </div>
        </div>

    </div>

    );
}
