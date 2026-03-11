interface SectionDividerProps {
  variant?: "curve" | "slant" | "wave";
  flip?: boolean;
  className?: string;
  fromColor?: string;
  toColor?: string;
}

const SectionDivider = ({
  variant = "curve",
  flip = false,
  className = "",
  fromColor = "hsl(0 0% 10%)",
  toColor = "hsl(0 0% 8%)",
}: SectionDividerProps) => {
  const transform = flip ? "scale(1, -1)" : undefined;

  if (variant === "slant") {
    return (
      <div className={`relative h-12 sm:h-20 -my-px overflow-hidden ${className}`} style={{ background: toColor }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" style={{ transform }}>
          <polygon fill={fromColor} points="0,0 1440,0 1440,40 0,80" />
        </svg>
      </div>
    );
  }

  if (variant === "wave") {
    return (
      <div className={`relative h-12 sm:h-20 -my-px overflow-hidden ${className}`} style={{ background: toColor }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" style={{ transform }}>
          <path fill={fromColor} d="M0,0 L1440,0 L1440,30 Q1080,80 720,40 Q360,0 0,50 Z" />
        </svg>
      </div>
    );
  }

  // curve (default)
  return (
    <div className={`relative h-12 sm:h-20 -my-px overflow-hidden ${className}`} style={{ background: toColor }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" style={{ transform }}>
        <path fill={fromColor} d="M0,0 L1440,0 L1440,20 Q720,80 0,20 Z" />
      </svg>
    </div>
  );
};

export default SectionDivider;
