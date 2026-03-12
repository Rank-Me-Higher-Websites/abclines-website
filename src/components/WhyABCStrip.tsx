import { Shield, Clock, Users, Award } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const items = [
  { icon: Shield, label: "FMCSA Registered & Fully Insured", value: "Licensed" },
  { icon: Clock, label: "Average Response Time", value: "< 2 hrs" },
  { icon: Users, label: "Active Owner-Operators", value: "200+" },
  { icon: Award, label: "Years in Business", value: "5+" },
];

const WhyABCStrip = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className="relative border-y border-primary/20 py-8 sm:py-12 overflow-hidden"
      style={{ background: "hsl(0 0% 7%)" }}
    >
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 rounded-full bg-primary/3 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-center text-lg sm:text-2xl lg:text-3xl font-black uppercase tracking-wider text-green mb-6 sm:mb-8" style={{ textShadow: '0 0 20px hsl(142 60% 45% / 0.5), 0 0 40px hsl(142 60% 45% / 0.2)' }}>
          Why Choose ABC Lines
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {items.map((item, i) => (
            <div
              key={i}
              className={`group text-center cursor-default rounded-xl py-3 sm:py-4 px-2 transition-all duration-700
                hover:bg-green/5 hover:scale-105 hover:shadow-[0_0_25px_hsl(142_60%_45%/0.15)] ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <item.icon className="w-5 sm:w-7 h-5 sm:h-7 text-green mx-auto mb-2 sm:mb-3 group-hover:scale-125 transition-transform duration-300" />
              <p className="text-lg sm:text-2xl font-black text-foreground group-hover:text-green transition-colors duration-300">{item.value}</p>
              <p className="text-[9px] sm:text-xs text-muted-foreground mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyABCStrip;
