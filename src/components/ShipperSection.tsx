import { Package, Headphones, MapPin, Shield } from "lucide-react";
import ShipperForm from "./ShipperForm";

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
  return (
    <section id="shippers" className="relative py-12 sm:py-24 overflow-hidden scroll-mt-4">
      <div id="shipper-form" className="scroll-mt-4" />
      <div className="absolute inset-0 section-darker" />
      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-16">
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-16">
          {services.map((s, i) => (
            <div key={i} className="bg-card-gradient border border-border rounded-xl p-3 sm:p-5 text-center hover:border-primary/50 transition-colors">
              <s.icon className="w-5 sm:w-8 h-5 sm:h-8 text-highlight mx-auto mb-1.5 sm:mb-3" />
              <p className="font-bold text-foreground text-[11px] sm:text-sm mb-0.5 sm:mb-1">{s.name}</p>
              <p className="text-muted-foreground text-[9px] sm:text-xs">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Pain Points + Form */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div>
            <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-3 sm:mb-6">
              Tired of Carriers That <span className="text-highlight">Drop the Ball?</span>
            </h3>
            <div className="space-y-3 sm:space-y-6">
              {painPoints.map((pp, i) => (
                <div key={i} className="flex gap-2.5 sm:gap-4">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-highlight font-bold text-[10px] sm:text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-0.5 sm:mb-1 text-xs sm:text-base">{pp.problem}</p>
                    <p className="text-muted-foreground text-[11px] sm:text-sm">→ {pp.solution}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Signals */}
            <div className="mt-4 sm:mt-8 flex flex-wrap gap-1.5 sm:gap-3">
              {["MC# Licensed", "FMCSA Registered", "5+ Years Experience", "Nationwide Coverage"].map((badge, i) => (
                <span key={i} className="bg-secondary border border-border rounded-full px-2.5 sm:px-4 py-0.5 sm:py-1.5 text-[9px] sm:text-xs font-semibold text-foreground">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <ShipperForm />
        </div>
      </div>
    </section>
  );
};

export default ShipperSection;
