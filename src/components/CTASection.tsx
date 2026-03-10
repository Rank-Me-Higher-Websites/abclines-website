import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="apply" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 section-darker" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Limited Positions Available
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 max-w-3xl mx-auto leading-tight">
          Ready to Drive for a Company That <span className="text-highlight">Actually Cares?</span>
        </h2>

        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
          Join 50+ drivers who made the switch to ABC Lines. Apply in under 2 minutes or call us directly. We'll get back to you within 24 hours.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button variant="hero" size="lg" className="px-10 py-7 text-lg" asChild>
            <a href="#contact">
              Apply Now
              <ArrowRight className="w-5 h-5 ml-1" />
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" className="px-10 py-7 text-lg" asChild>
            <a href="tel:6302965235">
              <Phone className="w-5 h-5 mr-1" />
              Call (630) 296-5235
            </a>
          </Button>
        </div>

        {/* Quick stats */}
        <div className="flex flex-wrap justify-center gap-8 text-center">
          <div>
            <p className="text-3xl font-black text-highlight">$1,800+</p>
            <p className="text-muted-foreground text-sm">Weekly Avg Pay</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div>
            <p className="text-3xl font-black text-foreground">2,500+</p>
            <p className="text-muted-foreground text-sm">Miles Per Week</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div>
            <p className="text-3xl font-black text-foreground">50+</p>
            <p className="text-muted-foreground text-sm">Happy Drivers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
