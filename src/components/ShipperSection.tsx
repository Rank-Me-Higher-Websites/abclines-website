import { Package, Snowflake, Layers, Zap, Clock, Shield, Truck, Train } from "lucide-react";
import ShipperForm from "./ShipperForm";

const services = [
  { icon: Package, name: "Dry Van (FTL)", desc: "Full truckload dry freight, coast to coast" },
  { icon: Snowflake, name: "Reefer", desc: "Temperature-controlled for perishables" },
  { icon: Layers, name: "Flatbed", desc: "Oversized & heavy haul specialists" },
  { icon: Truck, name: "LTL", desc: "Cost-effective partial load shipping" },
  { icon: Zap, name: "Expedited", desc: "Time-critical, same-day & next-day" },
  { icon: Clock, name: "Dedicated", desc: "Consistent capacity, dedicated drivers" },
  { icon: Train, name: "Intermodal", desc: "Rail + truck for long-haul savings" },
  { icon: Shield, name: "Insured & Bonded", desc: "Full cargo insurance on every load" },
];

const painPoints = [
  { problem: "Late pickups & missed appointments", solution: "98.5% on-time pickup rate with GPS-tracked fleet" },
  { problem: "No visibility on your freight", solution: "Real-time tracking & proactive status updates" },
  { problem: "Damage claims & freight loss", solution: "Full cargo insurance + professional load securement" },
  { problem: "Unreturned calls & poor communication", solution: "Dedicated account manager with direct line" },
];

const ShipperSection = () => {
  return (
    <section id="shippers" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 section-darker" />
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-sm font-bold uppercase tracking-wider">For Shippers & Brokers</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
            Reliable Freight. <span className="text-highlight">Every Time.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4">
            Whether you need one truck or a dedicated fleet, we deliver on time with full visibility and zero excuses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {services.map((s, i) => (
            <div key={i} className="bg-card-gradient border border-border rounded-xl p-5 text-center hover:border-primary/50 transition-colors">
              <s.icon className="w-8 h-8 text-highlight mx-auto mb-3" />
              <p className="font-bold text-foreground text-sm mb-1">{s.name}</p>
              <p className="text-muted-foreground text-xs">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Pain Points + Form */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Tired of Carriers That <span className="text-highlight">Drop the Ball?</span>
            </h3>
            <div className="space-y-6">
              {painPoints.map((pp, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-highlight font-bold text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-1">{pp.problem}</p>
                    <p className="text-muted-foreground text-sm">→ {pp.solution}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Signals */}
            <div className="mt-8 flex flex-wrap gap-3">
              {["MC# Licensed", "FMCSA Registered", "$1M Cargo Insurance", "CSA Compliant"].map((badge, i) => (
                <span key={i} className="bg-secondary border border-border rounded-full px-4 py-1.5 text-xs font-semibold text-foreground">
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
