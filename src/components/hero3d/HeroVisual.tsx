"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Cpu, ShieldCheck, Zap, Globe, Code2, Terminal as TerminalIcon, Sparkles } from "lucide-react";

/* ─────────────────────────────────────────────
   Global Edge Latency Nodes
───────────────────────────────────────────── */
const EDGE_REGIONS = [
  { region: "US-EAST (N. Virginia)", ping: "12ms", status: "OPTIMAL", load: "14%" },
  { region: "EU-CENTRAL (Frankfurt)", ping: "18ms", status: "OPTIMAL", load: "22%" },
  { region: "AP-NORTHEAST (Tokyo)", ping: "42ms", status: "OPTIMAL", load: "19%" },
  { region: "SA-EAST (São Paulo)", ping: "58ms", status: "OPTIMAL", load: "31%" },
  { region: "AP-SOUTHEAST (Singapore)", ping: "34ms", status: "OPTIMAL", load: "16%" },
];

/* ─────────────────────────────────────────────
   Streaming Edge Logs
───────────────────────────────────────────── */
const STREAM_LOGS = [
  { time: "00:00.01", level: "SYS", msg: "initialising elixir_core_v2.4 Engine..." },
  { time: "00:00.04", level: "NET", msg: "binding Edge worker nodes across 285 POPs" },
  { time: "00:00.09", level: "OPT", msg: "JIT compiling WebGL particle shader pipelines" },
  { time: "00:00.12", level: "PERF", msg: "LCP optimized → 0.58s [Score: 99.8]" },
  { time: "00:00.18", level: "SEC", msg: "TLS 1.3 handshake verified (0-RTT zero latency)" },
  { time: "00:00.24", level: "SYNC", msg: "hot-reloading edge state across distributed cache" },
  { time: "00:00.31", level: "AI", msg: "neural predictive prefetching warmed" },
  { time: "00:00.38", level: "LIVE", msg: "all systems operating at peak performance" },
];

/* ─────────────────────────────────────────────
   Topology Nodes for Interactive Graph
───────────────────────────────────────────── */
const TOPOLOGY_NODES = [
  { id: "core", x: 50, y: 50, label: "ELIXIR CORE", type: "PRIMARY", sub: "Edge Runtime" },
  { id: "cdn", x: 22, y: 28, label: "EDGE CDN", type: "EDGE", sub: "Global Anycast" },
  { id: "ai", x: 22, y: 72, label: "AI PREFETCH", type: "ENGINE", sub: "Neural Cache" },
  { id: "api", x: 78, y: 28, label: "GRAPHQL / REST", type: "API", sub: "Zero-Overhead" },
  { id: "db", x: 78, y: 72, label: "SHARDED DB", type: "STORAGE", sub: "Sub-5ms Query" },
];

const TOPOLOGY_EDGES = [
  ["core", "cdn"],
  ["core", "ai"],
  ["core", "api"],
  ["core", "db"],
  ["cdn", "ai"],
  ["api", "db"],
];

/* ─────────────────────────────────────────────
   Metric Gauges
───────────────────────────────────────────── */
const TELEMETRY_METRICS = [
  { label: "Lighthouse Speed", value: "99.8", unit: "/100", trend: "+2.4%", icon: Zap },
  { label: "Global Edge Latency", value: "32", unit: "ms avg", trend: "-18ms", icon: Globe },
  { label: "TTFB (Time to First Byte)", value: "14", unit: "ms", trend: "Instant", icon: Activity },
  { label: "Security & SLA", value: "99.99", unit: "% SLA", trend: "Zero-Downtime", icon: ShieldCheck },
];

type TabType = "TOPOLOGY" | "LATENCY" | "METRICS" | "LOGS";

export default function HeroVisual() {
  const [activeTab, setActiveTab] = useState<TabType>("TOPOLOGY");
  const [selectedNode, setSelectedNode] = useState<string | null>("core");
  const [logIndex, setLogIndex] = useState(4);
  const [activePings, setActivePings] = useState<{ [key: string]: number }>({
    "US-EAST (N. Virginia)": 12,
    "EU-CENTRAL (Frankfurt)": 18,
    "AP-NORTHEAST (Tokyo)": 42,
  });

  // Cycle streaming logs
  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % STREAM_LOGS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  // Simulate ping variations for latency monitor
  useEffect(() => {
    const pingInterval = setInterval(() => {
      setActivePings((prev) => ({
        "US-EAST (N. Virginia)": Math.floor(10 + Math.random() * 4),
        "EU-CENTRAL (Frankfurt)": Math.floor(16 + Math.random() * 5),
        "AP-NORTHEAST (Tokyo)": Math.floor(40 + Math.random() * 6),
      }));
    }, 2200);
    return () => clearInterval(pingInterval);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/80 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden select-none">
      
      {/* Top Futuristic Glass Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-zinc-900/60 backdrop-blur-md">
        
        {/* Status indicator */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-2.5 h-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#9B111E] opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9B111E]" />
          </div>
          <span className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
            ELIXIR // SYSTEM HUD
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
          {(["TOPOLOGY", "LATENCY", "METRICS", "LOGS"] as TabType[]).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  relative px-3 py-1 text-[11px] font-mono tracking-wider transition-all duration-300 rounded-md
                  ${isActive ? "text-white font-bold" : "text-zinc-400 hover:text-zinc-200"}
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="heroTabIndicator"
                    className="absolute inset-0 bg-[#9B111E]/20 border border-[#9B111E]/60 rounded-md"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Screen Area */}
      <div className="relative flex-1 p-5 min-h-[300px] flex flex-col justify-between bg-gradient-to-b from-transparent via-zinc-950/30 to-black/40">
        
        {/* Grid lines overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        {/* Ruby glow background aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#9B111E]/10 rounded-full blur-[90px] pointer-events-none" />

        <AnimatePresence mode="wait">
          
          {/* TAB 1: TOPOLOGY GRAPH */}
          {activeTab === "TOPOLOGY" && (
            <motion.div
              key="topology"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#9B111E]" />
                  ACTIVE NODE GRAPH
                </span>
                <span className="text-zinc-500">CLICK NODE TO INSPECT</span>
              </div>

              {/* Interactive SVG Network */}
              <div className="relative flex-1 w-full min-h-[220px] rounded-xl border border-white/5 bg-black/40 overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full max-h-[260px] p-2">
                  {/* Connection Lines */}
                  {TOPOLOGY_EDGES.map(([fromId, toId], idx) => {
                    const fromNode = TOPOLOGY_NODES.find((n) => n.id === fromId)!;
                    const toNode = TOPOLOGY_NODES.find((n) => n.id === toId)!;
                    const isSelected = selectedNode === fromId || selectedNode === toId;

                    return (
                      <g key={idx}>
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke={isSelected ? "rgba(155, 17, 30, 0.6)" : "rgba(255, 255, 255, 0.12)"}
                          strokeWidth={isSelected ? "0.8" : "0.5"}
                          strokeDasharray={isSelected ? "none" : "1,1"}
                        />
                        {/* Animated signal particle along line */}
                        <circle r="1" fill="#9B111E">
                          <animateMotion
                            dur={`${2 + idx * 0.4}s`}
                            repeatCount="indefinite"
                            path={`M${fromNode.x},${fromNode.y} L${toNode.x},${toNode.y}`}
                          />
                        </circle>
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {TOPOLOGY_NODES.map((node) => {
                    const isCore = node.type === "PRIMARY";
                    const isSelected = selectedNode === node.id;

                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer transition-transform duration-300 hover:scale-110"
                        onClick={() => setSelectedNode(node.id)}
                      >
                        {/* Core glow ring */}
                        {isCore && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="12"
                            fill="none"
                            stroke="#9B111E"
                            strokeWidth="0.4"
                            opacity="0.4"
                          >
                            <animate attributeName="r" values="10;14;10" dur="3s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite" />
                          </circle>
                        )}

                        {/* Outer Circle */}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isCore ? "7" : "5"}
                          fill={isCore ? "rgba(155, 17, 30, 0.25)" : "rgba(20, 20, 25, 0.9)"}
                          stroke={isSelected ? "#FFFFFF" : isCore ? "#9B111E" : "rgba(255, 255, 255, 0.25)"}
                          strokeWidth={isSelected ? "1" : "0.6"}
                        />

                        {/* Center Dot */}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isCore ? "2.5" : "1.8"}
                          fill={isCore ? "#9B111E" : "#FFFFFF"}
                        />

                        {/* Node Label */}
                        <text
                          x={node.x}
                          y={node.y + (isCore ? 12 : 10)}
                          textAnchor="middle"
                          fill={isSelected ? "#FFFFFF" : "rgba(255, 255, 255, 0.6)"}
                          fontSize="3.2"
                          fontWeight={isSelected ? "700" : "500"}
                          fontFamily="monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Node Detail HUD overlay */}
                {selectedNode && (
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg border border-white/10 bg-zinc-950/90 backdrop-blur-md flex items-center justify-between text-[11px] font-mono">
                    <div>
                      <span className="text-[#9B111E] font-bold me-2">
                        {TOPOLOGY_NODES.find((n) => n.id === selectedNode)?.label}
                      </span>
                      <span className="text-zinc-400">
                        ({TOPOLOGY_NODES.find((n) => n.id === selectedNode)?.sub})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        ACTIVE
                      </span>
                      <span>LATENCY: 0.4ms</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 2: LATENCY MONITOR */}
          {activeTab === "LATENCY" && (
            <motion.div
              key="latency"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3">
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#9B111E]" />
                  GLOBAL EDGE TELEMETRY
                </span>
                <span className="text-emerald-400 text-[10px]">● ALL REGIONS ONLINE</span>
              </div>

              <div className="space-y-2 flex-1 overflow-y-auto pr-1">
                {EDGE_REGIONS.map((reg) => {
                  const pingVal = activePings[reg.region] || parseInt(reg.ping);
                  return (
                    <div
                      key={reg.region}
                      className="p-3 rounded-lg border border-white/5 bg-zinc-900/40 backdrop-blur-sm flex items-center justify-between hover:border-white/20 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <div>
                          <div className="text-xs font-medium text-white font-mono">{reg.region}</div>
                          <div className="text-[10px] text-zinc-500 font-mono">Load: {reg.load}</div>
                        </div>
                      </div>
                      <div className="text-right font-mono">
                        <div className="text-xs font-bold text-[#9B111E]">{pingVal}ms</div>
                        <div className="text-[10px] text-emerald-400">{reg.status}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 3: METRICS GAUGE */}
          {activeTab === "METRICS" && (
            <motion.div
              key="metrics"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#9B111E]" />
                  CORE ENGINE METRICS
                </span>
                <span className="text-zinc-500 text-[10px]">AUTOMATED AUDIT</span>
              </div>

              <div className="grid grid-cols-2 gap-3 flex-1">
                {TELEMETRY_METRICS.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div
                      key={m.label}
                      className="relative p-4 rounded-xl border border-white/10 bg-zinc-900/50 flex flex-col justify-between overflow-hidden group hover:border-[#9B111E]/50 transition-all duration-300"
                    >
                      {/* Corner Accent */}
                      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#9B111E]/40 rounded-tr-xl" />
                      
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                          {m.label}
                        </span>
                        <Icon className="w-4 h-4 text-[#9B111E] group-hover:scale-110 transition-transform" />
                      </div>

                      <div>
                        <div className="text-2xl font-bold font-mono text-white tracking-tight">
                          {m.value}
                          <span className="text-xs text-zinc-400 font-normal ms-1">{m.unit}</span>
                        </div>
                        <div className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
                          <span>{m.trend}</span>
                          <span className="text-zinc-500">vs industry avg</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 4: STREAM LOGS */}
          {activeTab === "LOGS" && (
            <motion.div
              key="logs"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3">
                <span className="flex items-center gap-1.5">
                  <TerminalIcon className="w-3.5 h-3.5 text-[#9B111E]" />
                  REALTIME EDGE EXECUTION LOGS
                </span>
                <span className="text-[#9B111E] font-bold text-[10px]">LIVE FEED</span>
              </div>

              <div className="font-mono text-[11px] space-y-2 flex-1 overflow-y-auto p-3 rounded-xl border border-white/5 bg-black/60">
                {STREAM_LOGS.slice(0, logIndex + 4).map((log, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 leading-relaxed"
                    style={{ opacity: i === logIndex + 3 ? 1 : 0.65 }}
                  >
                    <span className="text-zinc-500 text-[10px]">[{log.time}]</span>
                    <span className="px-1 py-0.5 rounded text-[9px] font-bold bg-white/10 text-white me-1">
                      {log.level}
                    </span>
                    <span className={i === logIndex + 3 ? "text-[#9B111E] font-semibold" : "text-zinc-300"}>
                      {log.msg}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Bottom Telemetry Footer Strip */}
      <div className="px-5 py-3 border-t border-white/10 bg-zinc-950/90 flex flex-wrap items-center justify-between text-[10px] font-mono text-zinc-400">
        <div className="flex items-center gap-4">
          <span>FRAMEWORK: <strong className="text-white">NEXT.JS 16 REACT 19</strong></span>
          <span className="hidden sm:inline">RUNTM: <strong className="text-white">EDGE V8</strong></span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
          <Sparkles className="w-3 h-3 text-[#9B111E]" />
          <span>ZERO-BLOAT OPTIMIZED</span>
        </div>
      </div>

    </div>
  );
}

