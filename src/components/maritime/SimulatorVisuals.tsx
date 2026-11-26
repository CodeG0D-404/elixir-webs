import React from "react";
import { Radio, Gauge, Flame, Monitor, ShieldAlert, Activity } from "lucide-react";

/**
 * Technical Hero Console Visual representing all three STCW simulators
 * running in a browser on standard PCs under one Instructor Station.
 */
export function HeroSimulatorConsole() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#07090E]/90 p-5 sm:p-6 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9B111E]" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
            ELIXIR WEBS // STCW SIMULATOR SUITE
          </span>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-emerald-400 uppercase">
          BROWSER · STANDARD PC
        </span>
      </div>

      {/* Three simulator modules */}
      <div className="grid gap-3 sm:grid-cols-3 mb-5">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <Radio size={15} className="text-[#9B111E]" />
            <span className="font-mono text-[10px] text-zinc-500">IMO 1.25</span>
          </div>
          <p className="text-sm font-semibold text-white">GMDSS · GOC</p>
          <p className="mt-1 font-mono text-[11px] text-zinc-400">23 consoles · 1+12</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <Gauge size={15} className="text-[#9B111E]" />
            <span className="font-mono text-[10px] text-zinc-500">IMO 2.07</span>
          </div>
          <p className="text-sm font-semibold text-white">Engine Room</p>
          <p className="mt-1 font-mono text-[11px] text-zinc-400">6S80ME-C9.2 · 1+20</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <Flame size={15} className="text-[#9B111E]" />
            <span className="font-mono text-[10px] text-zinc-500">IMO 7.13/14</span>
          </div>
          <p className="text-sm font-semibold text-white">Advanced IGF</p>
          <p className="mt-1 font-mono text-[11px] text-zinc-400">LNG / LPG · 1+20</p>
        </div>
      </div>

      {/* Station Matrix */}
      <div className="rounded-xl border border-white/10 bg-black/50 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
            CLASSROOM STATIONS
          </span>
          <span className="font-mono text-[10px] text-zinc-400">
            1 INSTRUCTOR + 20 TRAINEES
          </span>
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
          {Array.from({ length: 20 }).map((_, idx) => {
            const isAlert = idx === 4 || idx === 13;
            return (
              <div
                key={idx}
                className={`rounded-md border px-1.5 py-2 text-center font-mono text-[10px] ${
                  isAlert
                    ? "border-[#9B111E]/60 bg-[#9B111E]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400"
                }`}
              >
                STN-{String(idx + 1).padStart(2, "0")}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Schematic visual for each simulator card & detailed section.
 */
export function SimulatorSchematic({
  id,
  modules,
  metrics,
}: {
  id: string;
  modules: string[];
  metrics?: { label: string; value: string }[];
}) {
  const Icon = id === "gmdss" ? Radio : id === "engine-room" ? Gauge : Flame;
  const code =
    id === "gmdss"
      ? "GMDSS // A-IV/2"
      : id === "engine-room"
      ? "ERS 6S80ME-C9.2 // A-III/1"
      : "ADVANCED IGF // A-V/3-2";

  return (
    <div className="relative rounded-2xl border border-white/10 bg-zinc-950/80 p-5 sm:p-6 backdrop-blur-xl shadow-2xl overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#9B111E]/10 blur-[100px]"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#9B111E]">
            <Icon size={16} />
          </div>
          <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
            {code}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          STCW
        </span>
      </div>

      {/* Telemetry Metrics (optional) */}
      {metrics && metrics.length > 0 && (
        <div className="relative z-10 grid grid-cols-3 gap-2.5 mb-5">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <span className="block text-lg sm:text-xl font-bold text-white">
                {metric.value}
              </span>
              <span className="mt-1 block font-mono text-[10px] tracking-wider text-zinc-400">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Simulated Subsystems */}
      <div className="relative z-10 space-y-2">
        <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase mb-2.5">
          // SIMULATED SYSTEMS
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {modules.map((mod, idx) => (
            <div
              key={mod}
              className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs text-zinc-300"
            >
              <span className="truncate pr-2">{mod}</span>
              <span className="font-mono text-[10px] text-zinc-500">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Instructor Station Control Console visual.
 */
export function InstructorStationVisual() {
  const stationLogs = [
    { station: "STN-01", event: "Failed feeder — fault injected", status: "ACTIVE" },
    { station: "STN-02", event: "Blackout recovery scenario", status: "LOGGED" },
    { station: "STN-03", event: "Gas leak — ESD response recorded", status: "LOGGED" },
    { station: "STN-04", event: "Radio static — conditions set", status: "ACTIVE" },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-6 backdrop-blur-xl shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <Monitor size={16} className="text-[#9B111E]" />
          <span className="font-mono text-xs tracking-[0.2em] text-white uppercase">
            INSTRUCTOR STATION
          </span>
        </div>
        <span className="font-mono text-[10px] text-zinc-400 uppercase">
          1 INSTRUCTOR + CLASS
        </span>
      </div>

      {/* Control Strip */}
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="flex items-center gap-2 text-zinc-400 mb-1">
            <Activity size={13} className="text-emerald-400" />
            <span className="font-mono text-[10px] uppercase">Stations</span>
          </div>
          <p className="text-xs font-medium text-white">Alarms &amp; Actions</p>
        </div>
        <div className="rounded-xl border border-[#9B111E]/30 bg-[#9B111E]/10 p-3">
          <div className="flex items-center gap-2 text-zinc-300 mb-1">
            <ShieldAlert size={13} className="text-[#9B111E]" />
            <span className="font-mono text-[10px] uppercase">Faults</span>
          </div>
          <p className="text-xs font-medium text-white">One or Whole Class</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="flex items-center gap-2 text-zinc-400 mb-1">
            <Monitor size={13} className="text-zinc-300" />
            <span className="font-mono text-[10px] uppercase">Debrief</span>
          </div>
          <p className="text-xs font-medium text-white">Logs, Replay &amp; Reports</p>
        </div>
      </div>

      {/* Live Action Log Feed */}
      <div className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-2.5">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
            // ACTION LOGS &amp; CONDITIONS
          </span>
          <span className="font-mono text-[10px] text-zinc-500">PRINTABLE REPORTS</span>
        </div>
        {stationLogs.map((item) => (
          <div
            key={item.station}
            className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-white/[0.04] last:border-0"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-[11px] text-[#9B111E] font-semibold shrink-0">
                {item.station}
              </span>
              <span className="text-zinc-300 truncate">{item.event}</span>
            </div>
            <span
              className={`font-mono text-[10px] px-2 py-0.5 rounded border shrink-0 ${
                item.status === "LOGGED"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : "border-[#9B111E]/40 bg-[#9B111E]/15 text-zinc-200"
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
