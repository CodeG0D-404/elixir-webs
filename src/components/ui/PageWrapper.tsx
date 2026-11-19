interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Sits above the fixed global StarBackground + MouseGlow layers (z-0).
 * All page content goes inside this wrapper.
 */
export default function PageWrapper({ children, className = "" }: PageWrapperProps) {
  return (
    <div className={`relative z-10 ${className}`}>
      {children}
    </div>
  );
}
