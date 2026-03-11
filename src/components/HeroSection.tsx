import { ArrowRight, Phone, TrendingUp, Truck, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import heroTrucks from "@/assets/hero-trucks.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img src={heroTrucks} alt="ABC Lines fleet of semi trucks" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="border border-foreground/30 rounded-lg px-3 py-1.5">
            <span className="text-foreground font-extrabold text-lg tracking-tight">ABC</span>
            <span className="block text-foreground/60 text-[10px] font-semibold tracking-[0.25em] -mt-1">LINES</span>
          </div>
          <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Trusted Since 2020 · Woodridge, IL
          </div>
          <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Now Hiring Drivers & Accepting Freight
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Copy */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
              Miles for Drivers.
              <br />
              <span className="text-highlight">Reliability for Shippers.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
              ABC Lines delivers consistent freight capacity for shippers and top-paying lanes for CDL-A drivers. 
              <span className="text-highlight font-semibold"> Modern equipment</span>, 
              <span className="text-foreground font-semibold"> 99.2% on-time rate</span>, and a team that picks up the phone.
            </p>

            {/* Stat badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 text-sm font-medium">
                <TrendingUp className="w-4 h-4 text-highlight" />
                Competitive Weekly Pay
              </div>
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 text-sm font-medium">
                <Truck className="w-4 h-4 text-highlight" />
                Modern Fleet
              </div>
              <div className="flex items-center gap-2 bg-secondary rounded-full px-4 py-2 text-sm font-medium">
                <MapPin className="w-4 h-4 text-highlight" />
                All 50 States
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button variant="hero" size="lg" className="px-8 py-6 text-base" asChild>
                <a href="#drivers">
                  I'm a Driver
                  <ArrowRight className="w-5 h-5 ml-1" />
                </a>
              </Button>
              <Button variant="heroOutline" size="lg" className="px-8 py-6 text-base" asChild>
                <a href="#shippers">
                  I Need Freight Moved
                  <ArrowRight className="w-5 h-5 ml-1" />
                </a>
              </Button>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="tel:16302965235" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm font-semibold">1-630-296-5235</span>
              </a>
              <span className="text-border">|</span>
              <span className="text-muted-foreground text-sm">Mon-Fri 6AM-8PM MST</span>
              <span className="text-border">|</span>
              <span className="text-muted-foreground text-sm">10K+ Loads Delivered</span>
            </div>
          </div>

          {/* Right - Video Placeholder */}
          <div className="hidden lg:block">
            <div className="aspect-video rounded-2xl border-2 border-border/50 bg-background/40 backdrop-blur-sm overflow-hidden flex items-center justify-center relative group cursor-pointer hover:border-primary/40 transition-colors">
              {/* Replace the contents of this div with a video element or iframe */}
              <div className="absolute inset-0 bg-card-gradient opacity-60" />
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center glow-red group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 text-primary-foreground ml-1" />
                </div>
                <p className="text-foreground/70 text-sm font-semibold">Watch Our Story</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
