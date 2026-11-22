"use client";

import { useEffect, useState } from "react";

type Line = {
  text: string;
  type: "command" | "process" | "success" | "status";
};

const MODULES = [
  {
    command: "elixir init --project=growth-platform",
    success: "✓ Core architecture generated (Next.js 15 + TypeScript)",
    steps: [
      "Configuring edge rendering & server components...",
      "Binding brand design tokens (Inter typography, #0A0A0A base)...",
      "Auditing bundle size — zero unused client scripts...",
    ],
  },
  {
    command: "elixir link --integrations=crm,payments,api",
    success: "✓ Business integrations synchronized",
    steps: [
      "Securing webhook channels & API endpoints...",
      "Configuring role-based client portal authentication...",
      "Enabling real-time lead routing and notifications...",
    ],
  },
  {
    command: "elixir optimize --target=core-web-vitals",
    success: "✓ 99+ PageSpeed score verified",
    steps: [
      "Pre-rendering static routes on worldwide Edge CDN...",
      "Sub-2s page load benchmark validated across mobile devices...",
      "Structured schema markup and meta tags compiled...",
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

          await sleep(600);

          for (const step of module.steps) {
            if (!mounted) return;

            setLines([
              ...completed,
              {
                text: `> ${module.command} `,
                type: "command",
              },
              {
                text: `  [..] ${step}`,
                type: "process",
              },
            ]);

            await sleep(550);
          }

          completed.push({
            text: module.success,
            type: "success",
          });

          setLines([...completed]);

          await sleep(600);
        }

        setLines([
          ...completed,
          {
            text: "SYSTEM STATUS: PRODUCTION ARCHITECTURE ONLINE",
            type: "status",
          },
        ]);

        await sleep(3500);

        setActive(false);
        await sleep(400);
        setLines([]);
        await sleep(400);
        setActive(true);
      }
    };

    run();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="terminal-border overflow-hidden rounded-2xl bg-zinc-950/80 border border-white/10 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-zinc-950 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-2 font-mono text-xs text-zinc-400">
            elixir-build-engine // production
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#9B111E] animate-pulse" />
          <span className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
            ACTIVE
          </span>
        </div>
      </div>

      {/* Terminal Body */}
      <div
        className={`
          h-[460px]
          p-6
          overflow-y-auto
          transition-opacity
          duration-300
          ${active ? "opacity-100" : "opacity-0"}
        `}
      >
        <div className="font-mono text-xs sm:text-sm space-y-3.5">
          {lines.map((line, index) => {
            let className = "text-zinc-400";

            if (line.type === "command") {
              className = "text-white font-medium";
            } else if (line.type === "process") {
              className = "text-zinc-500";
            } else if (line.type === "success") {
              className = "text-emerald-400 font-medium";
            } else if (line.type === "status") {
              className = "text-[#9B111E] font-bold border-t border-white/10 pt-3 block";
            }

            return (
              <div key={index} className={className}>
                {line.text}
              </div>
            );
          })}

          {lines.length > 0 &&
            !lines.some((line) => line.type === "status") && (
              <span className="inline-block h-4 w-[2px] bg-[#9B111E] animate-cursor-blink ml-1 align-middle" />
            )}
        </div>
      </div>
    </div>
  );
}
