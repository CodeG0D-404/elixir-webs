import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article" | "section" | "li";
}

/**
 * Reusable glassmorphism card — the canonical card style from the Contact page design system.
 */
export default function GlassCard({
  children,
  className = "",
  hover = false,
  as: Tag = "div",
}: GlassCardProps) {
  return (
    <Tag
      className={`
        rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-xl
        ${hover
          ? "transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          : ""
        }
        ${className}
      `}
    >
      {children}
    </Tag>
  );
}
