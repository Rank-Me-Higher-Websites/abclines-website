import { DollarSign, Home, Truck, Shield, Clock, Headphones } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "$1,400–$1,800/Week",
    description: "Competitive weekly pay with direct deposit every Friday. No waiting, no games.",
  },
  {
    icon: Truck,
    title: "2022+ Equipment",
    description: "Late-model Freightliner Cascadias with all the bells and whistles. No breakdowns.",
  },
  {
    icon: Home,
    title: "Weekly Home Time",
    description: "Consistent home time that actually happens. Be there for your family.",
  },
  {
    icon: Shield,
    title: "No-Touch Freight",
    description: "100% no-touch dry van freight. Your back will thank you.",
  },
  {
    icon: Clock,
    title: "2,500+ Miles/Week",
    description: "Guaranteed consistent miles so you can plan your earnings with confidence.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Real humans answering your calls, day or night. You're never on your own.",
  },
];

const BenefitsSection = () => {
  return (
    <section id="services" className="section-darker py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-sm font-bold uppercase tracking-wider">What We Offer</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
            Built for Drivers Who Want <span className="text-highlight">More</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="bg-card-gradient border border-border rounded-2xl p-8 hover:border-primary/40 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-highlight" />
              </div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
