"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/**
 * Reusable conversion section used at the bottom of all inner pages.
 * Consistent Ruby Red CTA per brand rules.
 */
export default function CTASection({
  title = "Ready to build something extraordinary?",
  subtitle = "Let's create a digital experience that drives your business forward.",
  primary = { label: "Start a Project", href: "/contact" },
  secondary = { label: "View Our Work", href: "/portfolio" },
}: CTASectionProps) {
  return (
    <section className="relative py-32 px-6 text-center overflow-hidden">
      {/* Decorative border line */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent"
      />

      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[300px] w-[600px] rounded-full bg-[#9B111E]/5 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        {/* Label */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
            Currently accepting new projects
          </span>
        </div>

        <h2 className="mb-6 text-4xl font-bold tracking-tight leading-[0.92] text-white md:text-5xl">
          {title}
        </h2>

        <p className="mb-10 text-lg text-zinc-400 leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href={primary.href}
            className="inline-flex items-center gap-3 rounded-lg bg-[#9B111E] px-8 py-4 font-medium text-white transition-all duration-300 hover:bg-[#b81423] hover:shadow-[0_0_30px_rgba(155,17,30,0.4)] active:scale-[0.98]"
          >
            {primary.label}
            <ArrowRight size={18} />
          </Link>

          <Link
            href={secondary.href}
            className="inline-flex items-center gap-3 rounded-lg border border-white/10 px-8 py-4 font-medium text-zinc-300 transition-all duration-300 hover:border-white hover:text-white active:scale-[0.98]"
          >
            {secondary.label}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
