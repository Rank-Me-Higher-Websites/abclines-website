import { ArrowRight, Phone } from "lucide-react";
import AnimatedLines from "./AnimatedLines";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const CTASection = () => {
  const { ref, isVisible } = useScrollReveal();
  const loads = useAnimatedCounter(10, isVisible, 1200);
  const onTime = useAnimatedCounter(99.2, isVisible, 1500, 1);
  const states = useAnimatedCounter(50, isVisible, 1000);

  return (
    <section id="apply" className="relative py-10 sm:py-16 overflow-hidden">
      <AnimatedLines variant="lines" />
      <div className="absolute inset-0 section-darker" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/3 blur-3xl" />

      <div
        ref={ref}
        className={`relative z-10 container mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="inline-flex items-center gap-1.5 sm:gap-2 badge-urgency px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-4 sm:mb-8 animate-[badge-pulse_3s_ease-in-out_infinite]">
          <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-primary animate-pulse" />
          Limited Positions Available
        </div>

        <h2 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black mb-3 sm:mb-6 max-w-3xl mx-auto leading-tight">
          Ready to <span className="text-highlight">Get Started?</span>
        </h2>

        <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-10">
          Whether you're a driver looking for better miles or a shipper needing reliable capacity — we're ready to talk.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2.5 sm:gap-4 mb-4 sm:mb-8">
          <Button variant="hero" size="lg" className="px-6 sm:px-10 py-4 sm:py-7 text-sm sm:text-lg w-full sm:w-auto" asChild>
            <a href="#driver-form">
              Apply as Owner-Operator
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" className="px-6 sm:px-10 py-4 sm:py-7 text-sm sm:text-lg w-full sm:w-auto" asChild>
            <a href="tel:16302965235">
              Request a Shipping Quote
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
            </a>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-12 text-xs sm:text-sm">
          <Phone className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-muted-foreground" />
          <a href="tel:16302965235" className="text-foreground font-semibold hover:text-highlight transition-colors">
            1-630-296-5235
          </a>
          <span className="text-muted-foreground text-[10px] sm:text-sm">· Mon-Fri 6AM-8PM MST</span>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-4 sm:gap-8 text-center">
          <div>
            <p className="text-xl sm:text-3xl font-black text-green" style={{ textShadow: '0 0 8px hsl(142 60% 45% / 0.3)' }}>{Math.round(loads)}K+</p>
            <p className="text-muted-foreground text-[10px] sm:text-sm">Loads Delivered</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-border" />
          <div>
            <p className="text-xl sm:text-3xl font-black text-foreground">{onTime.toFixed(1)}%</p>
            <p className="text-muted-foreground text-[10px] sm:text-sm">On-Time Rate</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-border" />
          <div>
            <p className="text-xl sm:text-3xl font-black text-foreground">{Math.round(states)}</p>
            <p className="text-muted-foreground text-[10px] sm:text-sm">States Covered</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-border" />
          <div>
            <p className="text-xl sm:text-3xl font-black text-foreground">Since 2020</p>
            <p className="text-muted-foreground text-[10px] sm:text-sm">Trusted Partner</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
