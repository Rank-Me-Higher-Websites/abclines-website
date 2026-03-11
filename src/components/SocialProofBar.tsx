import { TrendingUp, Truck, Headphones, Globe } from "lucide-react";

const stats = [
  { icon: Truck, label: "Loads Delivered", value: "10K+" },
  { icon: Globe, label: "Nationwide Coverage", value: "50 States" },
  { icon: TrendingUp, label: "On-Time Rate", value: "99.2%" },
  { icon: Headphones, label: "Driver Support", value: "24/7" },
];

const SocialProofBar = () => {
  return (
    <section className="border-y border-border bg-card-gradient py-4 sm:py-6">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-8 lg:gap-16">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center justify-center gap-2 sm:gap-3">
              <stat.icon className="w-4 sm:w-5 h-4 sm:h-5 text-highlight flex-shrink-0" />
              <div>
                <p className="text-base sm:text-lg font-black text-foreground">{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofBar;
