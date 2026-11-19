interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

/**
 * Mono-style section label in the // STYLE pattern used throughout the brand.
 */
export default function SectionLabel({ children, className = "", align = "left" }: SectionLabelProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${className}`}>
      <span className="h-px w-8 bg-zinc-800" />
      <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
        {children}
      </span>
      <span className="h-px w-8 bg-zinc-800" />
    </div>
  );
}
