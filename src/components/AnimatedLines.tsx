const AnimatedLines = ({
  variant = "lines",
  className = "",
}: {
  variant?: "lines" | "dots" | "grid";
  className?: string;
}) => {
  if (variant === "dots") {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/10 animate-float-dot"
            style={{
              width: `${4 + (i % 4) * 3}px`,
              height: `${4 + (i % 4) * 3}px`,
              left: `${(i * 8.3) % 100}%`,
              top: `${(i * 13.7 + 10) % 90}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 3) * 3}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === "grid") {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {/* Horizontal moving lines */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent animate-slide-h"
            style={{
              top: `${20 + i * 20}%`,
              width: "40%",
              animationDelay: `${i * 2}s`,
              animationDuration: `${8 + i * 2}s`,
            }}
          />
        ))}
        {/* Vertical moving lines */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent animate-slide-v"
            style={{
              left: `${25 + i * 25}%`,
              height: "30%",
              animationDelay: `${i * 2.5}s`,
              animationDuration: `${10 + i * 2}s`,
            }}
          />
        ))}
      </div>
    );
  }

  // lines (default) — diagonal sweeping lines
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-gradient-to-r from-transparent via-primary/8 to-transparent animate-sweep-line"
          style={{
            width: "150%",
            height: "1px",
            top: `${10 + i * 16}%`,
            left: "-50%",
            transform: `rotate(${-15 + (i % 3) * 8}deg)`,
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${7 + (i % 3) * 3}s`,
          }}
        />
      ))}
      {/* Floating geometric shapes */}
      {[...Array(5)].map((_, i) => (
        <div
          key={`shape-${i}`}
          className="absolute border border-primary/8 animate-float-shape"
          style={{
            width: `${30 + i * 15}px`,
            height: `${30 + i * 15}px`,
            borderRadius: i % 2 === 0 ? "50%" : "4px",
            left: `${10 + i * 18}%`,
            top: `${15 + (i * 23) % 60}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${8 + i * 2}s`,
            transform: `rotate(${i * 45}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedLines;
