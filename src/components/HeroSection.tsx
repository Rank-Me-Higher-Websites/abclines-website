import { ArrowRight, Phone, TrendingUp, Truck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroTrucks from "@/assets/hero-trucks.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroTrucks} alt="ABC Lines fleet of semi trucks" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Logo + Urgency */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="border border-foreground/30 rounded-lg px-3 py-1.5">
            <span className="text-foreground font-extrabold text-lg tracking-tight">ABC</span>
            <span className="block text-foreground/60 text-[10px] font-semibold tracking-[0.25em] -mt-1">LINES</span>
          </div>
          <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Hiring Now – Only 5 Spots Left
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
              Get Paid What You Deserve.
              <br />
              <span className="text-highlight">Drive for ABC Lines.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Stop chasing loads. Start running consistent miles with{" "}
              <span className="text-highlight font-semibold">CDL-A driver positions</span>{" "}
              that offer weekly home time, direct deposit every Friday, and{" "}
              <span className="text-highlight font-semibold">late-model equipment</span>{" "}
              that actually runs.
            </p>

            {/* Stat badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 text-sm font-medium">
                <TrendingUp className="w-4 h-4 text-highlight" />
                $1,400-$1,800/Week
              </div>
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 text-sm font-medium">
                <Truck className="w-4 h-4 text-highlight" />
                2022+ Equipment
              </div>
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 text-sm font-medium">
                <MapPin className="w-4 h-4 text-highlight" />
                No-Touch Freight
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button variant="hero" size="lg" className="px-8 py-6 text-base" asChild>
                <a href="#apply">
                  Apply in 2 Minutes
                  <ArrowRight className="w-5 h-5 ml-1" />
                </a>
              </Button>
              <Button variant="heroOutline" size="lg" className="px-8 py-6 text-base" asChild>
                <a href="tel:6302965235">
                  <Phone className="w-5 h-5 mr-1" />
                  Call (630) 296-5235
                </a>
              </Button>
            </div>

            {/* Trust */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["EK", "DN", "JM", "RS"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold border-2 border-background"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm font-bold ml-1">5.0</span>
              </div>
              <span className="text-muted-foreground text-sm">Trusted by 50+ CDL-A drivers</span>
            </div>
          </div>

          {/* Right side - floating stat cards */}
          <div className="hidden lg:block relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img src={heroTrucks} alt="ABC Lines fleet" className="w-full h-80 object-cover rounded-2xl" />
              <div className="absolute bottom-4 left-4 stat-card rounded-xl px-5 py-3 shadow-xl">
                <p className="text-2xl font-black text-highlight">$1,800+</p>
                <p className="text-xs font-medium text-muted-foreground">Weekly Earnings</p>
              </div>
              <div className="absolute top-4 right-4 stat-card rounded-xl px-5 py-3 shadow-xl">
                <p className="text-2xl font-black text-highlight">2,500+</p>
                <p className="text-xs font-medium text-muted-foreground">Miles/Week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
