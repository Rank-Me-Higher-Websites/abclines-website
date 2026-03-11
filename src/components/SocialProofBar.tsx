import { Users, TrendingUp, Truck, Headphones } from "lucide-react";

const stats = [
  { icon: Users, label: "Happy Drivers", value: "50+" },
  { icon: TrendingUp, label: "Weekly Miles", value: "2,500+" },
  { icon: Truck, label: "Weekly Pay", value: "$1,800+" },
  { icon: Headphones, label: "Driver Support", value: "24/7" },
];

const SocialProofBar = () => {
  return (
    <section className="border-y border-border bg-card-gradient py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 lg:gap-16">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              <stat.icon className="w-5 h-5 text-highlight flex-shrink-0" />
              <div>
                <p className="text-lg font-black text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofBar;
