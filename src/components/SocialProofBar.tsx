import { TrendingUp, Truck, Headphones, Globe } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const AnimatedStat = ({
  icon: Icon,
  label,
  end,
  suffix,
  prefix = "",
  decimals = 0,
  isVisible,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  end: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  isVisible: boolean;
  delay: number;
}) => {
  const count = useAnimatedCounter(end, isVisible, 1500, decimals);

  return (
    <div
      className={`group flex items-center justify-center gap-2 sm:gap-3 cursor-default
        rounded-lg py-1.5 px-3 transition-all duration-300
        hover:bg-green/5 hover:scale-105 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-green flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
      <div>
        <p className="text-base sm:text-lg font-black text-green group-hover:text-green transition-colors duration-300" style={{ textShadow: '0 0 6px hsl(142 60% 45% / 0.25)' }}>
          {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.round(count)}{suffix}
        </p>
        <p className="text-[10px] sm:text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
};

const SocialProofBar = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="border-y border-border bg-card-gradient py-1.5 sm:py-4">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-8 lg:gap-16">
          <AnimatedStat icon={Truck} label="Loads Delivered" end={10} suffix="K+" isVisible={isVisible} delay={0} />
          <AnimatedStat icon={Globe} label="Nationwide Coverage" end={50} suffix=" States" isVisible={isVisible} delay={100} />
          <AnimatedStat icon={TrendingUp} label="On-Time Rate" end={99.2} suffix="%" decimals={1} isVisible={isVisible} delay={200} />
          <AnimatedStat icon={Headphones} label="Driver Support" end={24} suffix="/7" isVisible={isVisible} delay={300} />
        </div>
      </div>
    </section>
  );
};

export default SocialProofBar;
