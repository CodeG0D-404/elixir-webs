"use client";

import { motion } from "framer-motion";
import React from "react";

interface PageHeroProps {
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

/**
 * Standard inner-page hero with badge, large heading, subtitle, and optional CTA children.
 * Used across all non-home pages for design consistency.
 */
export default function PageHero({
  badge,
  title,
  subtitle,
  align = "center",
  children,
}: PageHeroProps) {
  const isCenter = align === "center";

  return (
    <section
      className={`relative pt-36 pb-20 px-6 ${isCenter ? "text-center" : ""}`}
    >
      {/* Ambient top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-72 bg-gradient-to-r from-transparent via-white/8 to-transparent"
      />

      <div className={`mx-auto ${isCenter ? "max-w-4xl" : "max-w-5xl"}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Badge */}
          <div
            className={`mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5 backdrop-blur-md ${isCenter ? "" : ""}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#9B111E] animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
              {badge}
            </span>
          </div>

          {/* Title */}
          <h1
            className={`text-5xl font-bold tracking-tight leading-[0.92] mb-8 md:text-7xl ${
              isCenter ? "mx-auto max-w-3xl" : "max-w-2xl"
            }`}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg text-zinc-400 leading-relaxed md:text-xl ${
              isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>

          {children && <div className="mt-10">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
