import { Package, Headphones, MapPin, Shield, FileCheck, CheckCircle, Award, Globe } from "lucide-react";
import AnimatedLines from "./AnimatedLines";
import ShipperForm from "./ShipperForm";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  { icon: Package, name: "Dry Van Transportation", desc: "Full truckload dry freight, coast to coast" },
  { icon: MapPin, name: "Regional & OTR", desc: "Flexible coverage across all 50 states" },
  { icon: Headphones, name: "24/7 Dispatch Support", desc: "Round-the-clock coordination & tracking" },
  { icon: Shield, name: "Dedicated Lanes", desc: "Consistent capacity for your regular routes" },
];

const painPoints = [
  { problem: "Late pickups & missed appointments", solution: "99.2% on-time pickup rate with GPS-tracked fleet" },
  { problem: "No visibility on your freight", solution: "Real-time tracking & proactive status updates" },
  { problem: "Damage claims & freight loss", solution: "Professional load securement on every haul" },
  { problem: "Unreturned calls & poor communication", solution: "Dedicated account manager with direct line" },
];

const ShipperSection = () => {
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal();
  const { ref: painRef, isVisible: painVisible } = useScrollReveal();

  return (
    <section id="shippers" className="relative py-10 sm:py-16 overflow-hidden">
      <div className="absolute inset-0 section-darker dot-pattern overflow-hidden">
        <AnimatedLines variant="dots" />
      </div>
      {/* Decorative glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-primary/4 blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div
          ref={headingRef}
          className={`text-center mb-8 sm:mb-16 transition-all duration-700 ${
            headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-6 sm:w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-[10px] sm:text-sm font-bold uppercase tracking-wider">For Shippers & Brokers</span>
            <div className="w-6 sm:w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-tight">
            Reliable Freight. <span className="text-highlight">Every Time.</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto mt-2 sm:mt-4">
            Whether you need one truck or a dedicated fleet, we deliver on time with full visibility and zero excuses.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={cardsRef} className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-16">
          {services.map((s, i) => (
            <div
              key={i}
              className={`bg-card-gradient border border-border rounded-xl p-3 sm:p-5 text-center card-hover hover:border-primary/50 transition-all duration-500 ${
                cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <s.icon className="w-5 sm:w-8 h-5 sm:h-8 text-highlight mx-auto mb-1.5 sm:mb-3" />
              <p className="font-bold text-foreground text-[11px] sm:text-sm mb-0.5 sm:mb-1">{s.name}</p>
              <p className="text-muted-foreground text-[9px] sm:text-xs">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Pain Points + Form */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div ref={painRef}>
            <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-3 sm:mb-6">
              Tired of Carriers That <span className="text-highlight">Drop the Ball?</span>
            </h3>
            <div className="space-y-3 sm:space-y-6 accent-line-left">
              {painPoints.map((pp, i) => (
                <div
                  key={i}
                  className={`group flex gap-2.5 sm:gap-4 cursor-default rounded-lg py-2 sm:py-3 px-2 sm:px-3 -ml-2 sm:-ml-3
                    transition-all duration-500 hover:translate-x-2 hover:bg-primary/5 ${
                    painVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5
                    group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                    <span className="text-highlight font-bold text-[10px] sm:text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-0.5 sm:mb-1 text-xs sm:text-base group-hover:text-highlight transition-colors duration-300">{pp.problem}</p>
                    <p className="text-muted-foreground text-[11px] sm:text-sm">→ {pp.solution}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Signals */}
            <div className="mt-4 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {[
                { label: "MC# Licensed", Icon: FileCheck },
                { label: "FMCSA Registered", Icon: CheckCircle },
                { label: "5+ Years", Icon: Award },
                { label: "50 States", Icon: Globe },
              ].map((badge, i) => (
                  <div
                    key={i}
                    className="group flex flex-col items-center gap-1.5 sm:gap-2 py-2.5 sm:py-4 px-2 sm:px-3
                      bg-gradient-to-b from-green/10 to-green/5 border border-green/20
                      rounded-xl cursor-default transition-all duration-300
                      hover:border-green/40 hover:from-green/15 hover:to-green/10
                      hover:shadow-[0_0_25px_hsl(142_60%_45%/0.15)] hover:scale-[1.03]"
                  >
                    <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-green/15 flex items-center justify-center
                      group-hover:bg-green/25 group-hover:scale-110 transition-all duration-300">
                      <badge.Icon className="w-4 sm:w-5 h-4 sm:h-5 text-green" />
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold text-foreground text-center group-hover:text-green transition-colors duration-300">
                      {badge.label}
                    </span>
                  </div>
              ))}
            </div>
          </div>

          <div id="shipper-form" className="scroll-mt-8 sm:scroll-mt-16">
            <ShipperForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShipperSection;
