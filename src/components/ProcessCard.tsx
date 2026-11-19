"use client";

import { useMemo, useRef } from "react";

// ----------------------------------------------------
// Step 01 Icon (Discovery Scanner)
// ----------------------------------------------------
function DiscoveryIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className={`relative ${isActive ? "animate-magnifier" : ""}`}>
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <circle
          cx="20"
          cy="20"
          r="8"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2.5"
        />
        <line
          x1="26"
          y1="26"
          x2="38"
          y2="38"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M16 16 A 5 5 0 0 1 20 12"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity={isActive ? 0.7 : 0}
        />
      </svg>
    </div>
  );
}

// ----------------------------------------------------
// Step 02 Icon (Planning blueprint lines draw)
// ----------------------------------------------------
function PlanningIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
      <rect
        x="12"
        y="10"
        width="24"
        height="28"
        rx="2"
        stroke={isActive ? "#00D2FF" : "#3f3f46"}
        strokeWidth="2"
      />
      <line
        x1="18"
        y1="18"
        x2="30"
        y2="18"
        stroke={isActive ? "#00D2FF" : "#3f3f46"}
        strokeWidth="1.5"
        strokeDasharray="4 2"
        className={isActive ? "animate-blueprint" : ""}
      />
      <line
        x1="18"
        y1="24"
        x2="30"
        y2="24"
        stroke={isActive ? "#00D2FF" : "#3f3f46"}
        strokeWidth="1.5"
        strokeDasharray="4 2"
        className={isActive ? "animate-blueprint" : ""}
        style={{ animationDelay: "0.5s" }}
      />
      <line
        x1="18"
        y1="30"
        x2="26"
        y2="30"
        stroke={isActive ? "#00D2FF" : "#3f3f46"}
        strokeWidth="1.5"
        strokeDasharray="4 2"
        className={isActive ? "animate-blueprint" : ""}
        style={{ animationDelay: "1s" }}
      />
    </svg>
  );
}

// ----------------------------------------------------
// Step 03 Icon (Design bezier handles wiggle)
// ----------------------------------------------------
function DesignIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className={isActive ? "animate-pen" : ""}>
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <path
          d="M10 32 C 18 16, 30 16, 38 32"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="8"
          y="30"
          width="4"
          height="4"
          fill={isActive ? "#00D2FF" : "#3f3f46"}
        />
        <rect
          x="36"
          y="30"
          width="4"
          height="4"
          fill={isActive ? "#00D2FF" : "#3f3f46"}
        />
        <line
          x1="18"
          y1="18"
          x2="30"
          y2="18"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="1.5"
        />
        <circle cx="18" cy="18" r="2.5" fill={isActive ? "#FFFFFF" : "#3f3f46"} />
        <circle cx="30" cy="18" r="2.5" fill={isActive ? "#FFFFFF" : "#3f3f46"} />
        <path
          d="M 24 24 L 20 32 L 28 32 Z"
          fill={isActive ? "#00D2FF" : "transparent"}
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

// ----------------------------------------------------
// Step 04 Icon (Development code brackets pulse)
// ----------------------------------------------------
function DevelopmentIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className={isActive ? "animate-brackets" : ""}>
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <path
          d="M16 16 L8 24 L16 32"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 16 L40 24 L32 32"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="26"
          y1="14"
          x2="22"
          y2="34"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

// ----------------------------------------------------
// Step 05 Icon (Testing shield wave pulse)
// ----------------------------------------------------
function TestingIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative flex items-center justify-center w-12 h-12">
      <svg className="w-12 h-12 relative z-10" viewBox="0 0 48 48" fill="none">
        <path
          d="M24 8 C 30 8, 36 12, 36 20 C 36 28, 30 36, 24 40 C 18 36, 12 28, 12 20 C 12 12, 18 8, 24 8 Z"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 23 L23 27 L30 18"
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {isActive && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-10 h-10 rounded-full border-2 border-blue-400/40 animate-shield-wave absolute" />
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// Step 06 Icon (Launch Rocket ignition)
// ----------------------------------------------------
function LaunchIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className={isActive ? "animate-rocket" : ""}>
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <path
          d="M24 8 C 28 14, 28 26, 28 32 L 20 32 C 20 26, 20 14, 24 8 Z"
          fill={isActive ? "rgba(0, 210, 255, 0.05)" : "transparent"}
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="2"
        />
        <path
          d="M20 26 L14 30 L20 32 Z"
          fill={isActive ? "rgba(0, 210, 255, 0.1)" : "transparent"}
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="1.5"
        />
        <path
          d="M28 26 L34 30 L28 32 Z"
          fill={isActive ? "rgba(0, 210, 255, 0.1)" : "transparent"}
          stroke={isActive ? "#00D2FF" : "#3f3f46"}
          strokeWidth="1.5"
        />
        <path
          d="M22 14 Q24 10 26 14"
          stroke={isActive ? "#FFFFFF" : "#3f3f46"}
          strokeWidth="1.5"
        />
        {isActive && (
          <path
            d="M22 32 L24 40 L26 32 Z"
            fill="#FFA500"
            stroke="#FF4500"
            strokeWidth="1"
            className="animate-flame"
          />
        )}
      </svg>
    </div>
  );
}

// ----------------------------------------------------
// Icon mapping
// ----------------------------------------------------
const ICONS = {
  1: DiscoveryIcon,
  2: PlanningIcon,
  3: DesignIcon,
  4: DevelopmentIcon,
  5: TestingIcon,
  6: LaunchIcon,
};

interface ProcessCardProps {
  step: number;
  title: string;
  description: string;
  isActive: boolean;
}

export default function ProcessCard({
  step,
  title,
  description,
  isActive,
}: ProcessCardProps) {
  const IconComponent = ICONS[step as keyof typeof ICONS] || DiscoveryIcon;

  return (
    <div
      className={`
        relative flex flex-col md:flex-row items-stretch rounded-2xl border
        bg-[#05070c]/70 backdrop-blur-2xl transition-all duration-700
        ${
          isActive
            ? "border-blue-500/40 shadow-[0_0_35px_rgba(0,210,255,0.14)]"
            : "border-white/5 shadow-none"
        }
        hover:scale-[1.01] hover:border-blue-500/30 hover:shadow-[0_0_40px_rgba(0,210,255,0.08)]
        group overflow-hidden
      `}
    >
      {/* Animated Highlight Sweep Reflection on Active Card */}
      {isActive && (
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out bg-gradient-to-r from-transparent via-blue-500/10 to-transparent pointer-events-none" />
      )}

      {/* CSS Keyframes for custom self-contained SVG animations */}
      <style>{`
        @keyframes magnifier-scan {
          0% { transform: translate(-1.5px, -1.5px) rotate(0deg); }
          50% { transform: translate(2px, 2px) rotate(3deg); }
          100% { transform: translate(-1.5px, -1.5px) rotate(0deg); }
        }
        .animate-magnifier {
          animation: magnifier-scan 3.5s ease-in-out infinite;
        }
        
        @keyframes blueprint-grid {
          0% { stroke-dashoffset: 16; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-blueprint {
          animation: blueprint-grid 1.5s linear infinite;
        }

        @keyframes pen-handle {
          0% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
          100% { transform: rotate(-4deg); }
        }
        .animate-pen {
          animation: pen-handle 2.5s ease-in-out infinite;
          transform-origin: 24px 32px;
        }

        @keyframes brackets-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.08); opacity: 1; filter: drop-shadow(0 0 3px #00d2ff); }
        }
        .animate-brackets {
          animation: brackets-pulse 2s ease-in-out infinite;
        }

        @keyframes shield-pulse {
          0% { transform: scale(0.65); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        .animate-shield-wave {
          animation: shield-pulse 1.8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          transform-origin: 20px 20px;
        }

        @keyframes rocket-flame {
          0%, 100% { transform: scaleY(1); opacity: 0.8; }
          50% { transform: scaleY(1.4); opacity: 1; }
        }
        .animate-flame {
          animation: rocket-flame 0.12s linear infinite;
          transform-origin: 24px 32px;
        }
        
        @keyframes rocket-drift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-2.5px) rotate(0.8deg); }
        }
        .animate-rocket {
          animation: rocket-drift 2.2s ease-in-out infinite;
          transform-origin: 24px 24px;
        }
      `}</style>

      {/* Left section: Chip Housing */}
      <div
        className="
          relative flex items-center justify-center p-6 
          border-b md:border-b-0 md:border-r border-white/5 
          bg-black/20 w-full md:w-[160px] shrink-0
        "
      >
        {/* Motherboard integrated circuit microchip element */}
        <div
          className={`
            relative w-20 h-20 bg-[#070b13] border rounded-lg 
            flex items-center justify-center transition-all duration-700
            ${
              isActive
                ? "border-blue-400/80 shadow-[0_0_20px_rgba(0,210,255,0.22)]"
                : "border-white/10"
            }
          `}
        >
          {/* Microchip solder pins (Left side) */}
          <div className="absolute top-[14px] -left-[8px] w-[8px] h-[2.5px] bg-zinc-400 border-t border-zinc-200 rounded-l-sm" />
          <div className="absolute top-[28px] -left-[8px] w-[8px] h-[2.5px] bg-zinc-400 border-t border-zinc-200 rounded-l-sm" />
          <div className="absolute top-[42px] -left-[8px] w-[8px] h-[2.5px] bg-zinc-400 border-t border-zinc-200 rounded-l-sm" />
          <div className="absolute top-[56px] -left-[8px] w-[8px] h-[2.5px] bg-zinc-400 border-t border-zinc-200 rounded-l-sm" />
          <div className="absolute top-[70px] -left-[8px] w-[8px] h-[2.5px] bg-zinc-400 border-t border-zinc-200 rounded-l-sm" />

          {/* Microchip solder pins (Right side - connects to content card body) */}
          <div className="absolute top-[14px] -right-[8px] w-[8px] h-[2.5px] bg-zinc-500 border-t border-zinc-300 rounded-r-sm" />
          <div className="absolute top-[28px] -right-[8px] w-[8px] h-[2.5px] bg-zinc-500 border-t border-zinc-300 rounded-r-sm" />
          <div className="absolute top-[42px] -right-[8px] w-[8px] h-[2.5px] bg-zinc-500 border-t border-zinc-300 rounded-r-sm" />
          <div className="absolute top-[56px] -right-[8px] w-[8px] h-[2.5px] bg-zinc-500 border-t border-zinc-300 rounded-r-sm" />
          <div className="absolute top-[70px] -right-[8px] w-[8px] h-[2.5px] bg-zinc-500 border-t border-zinc-300 rounded-r-sm" />

          {/* Animated SVG Icon */}
          <IconComponent isActive={isActive} />
        </div>
      </div>

      {/* Right section: Content Details */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
        {/* Step Badge */}
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`
              w-1.5 h-1.5 rounded-full transition-colors duration-700
              ${
                isActive
                  ? "bg-blue-400 animate-pulse shadow-[0_0_8px_#3b82f6]"
                  : "bg-zinc-700"
              }
            `}
          />
          <span
            className={`
              font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-700
              ${isActive ? "text-blue-400" : "text-zinc-500"}
            `}
          >
            Step 0{step}
          </span>
        </div>

        {/* Title */}
        <h3
          className={`
            text-xl font-bold tracking-tight mb-2 transition-colors duration-700
            ${isActive ? "text-white" : "text-zinc-500"}
          `}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className={`
            text-xs md:text-sm leading-relaxed max-w-xl transition-colors duration-700
            ${isActive ? "text-zinc-300" : "text-zinc-600"}
          `}
        >
          {description}
        </p>

        {/* Action Link */}
        <a
          href="#contact"
          className={`
            mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase transition-all duration-300
            ${
              isActive
                ? "text-blue-400 hover:text-blue-300 hover:translate-x-1"
                : "text-zinc-600 pointer-events-none"
            }
          `}
        >
          Learn More <span className="text-xs">→</span>
        </a>
      </div>
    </div>
  );
}
