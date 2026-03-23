import { Check, DollarSign, MapPin, Truck } from "lucide-react";
import abcTruck from "@/assets/image_1773348321947.png";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const benefits = [
  "80% of gross revenue",
  "2,500–3,500 weekly miles ($8K+ gross/week)",
  "Dry van freight only — no-touch",
  "$2,000 sign-up bonus",
  "$2,500/driver unlimited referral bonus",
  "Fuel cards, ELD & PrePass provided",
  "Cargo & liability insurance included",
  "24/7 dispatch with top dispatchers",
  "Clean inspection bonus",
];

const OwnerOperatorSection = () => {
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: benefitsRef, isVisible: benefitsVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="drivers" className="section-dark py-4 sm:py-10 relative glow-accent dot-pattern">
      <div className="container mx-auto px-3 sm:px-6 relative z-10">
        <div
          ref={headingRef}
          className={`text-center mb-3 sm:mb-6 transition-all duration-700 ${
            headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-1.5 sm:mb-3">
            <div className="w-5 sm:w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-[9px] sm:text-sm font-bold uppercase tracking-wider">For Owner-Operators & CDL-A Drivers</span>
            <div className="w-5 sm:w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-base sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-tight">
            No BS. Just Miles, Money, and <span className="text-highlight">Respect.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-3 sm:gap-6 items-start max-w-6xl mx-auto">
          <div className="relative rounded-lg sm:rounded-xl overflow-hidden aspect-[5/2] sm:aspect-[16/9] bg-secondary">
            <img src={abcTruck} alt="ABC Lines Volvo truck #8333" loading="eager" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute bottom-0 inset-x-0 flex justify-center pb-1.5 sm:pb-3">
              <div className="rounded-md sm:rounded-xl px-2 sm:px-6 py-1.5 sm:py-3 flex gap-2.5 sm:gap-6 bg-background/90 backdrop-blur-sm border border-green/30">
                <div className="text-center">
                  <DollarSign className="w-3 sm:w-4 h-3 sm:h-4 text-green mx-auto" />
                  <p className="text-[10px] sm:text-base font-black text-green">80%</p>
                  <p className="text-[6px] sm:text-[9px] text-muted-foreground">Gross</p>
                </div>
                <div className="w-px bg-border/50 self-stretch" />
                <div className="text-center">
                  <MapPin className="w-3 sm:w-4 h-3 sm:h-4 text-green mx-auto" />
                  <p className="text-[10px] sm:text-base font-black text-green">50</p>
                  <p className="text-[6px] sm:text-[9px] text-muted-foreground">States</p>
                </div>
                <div className="w-px bg-border/50 self-stretch" />
                <div className="text-center">
                  <Truck className="w-3 sm:w-4 h-3 sm:h-4 text-green mx-auto" />
                  <p className="text-[10px] sm:text-base font-black text-green">$8K+</p>
                  <p className="text-[6px] sm:text-[9px] text-muted-foreground">Weekly</p>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={benefitsRef}
            className={`transition-all duration-700 ${benefitsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <p className="text-muted-foreground text-[10px] sm:text-sm mb-2 sm:mb-4">
              Stop chasing loads. Consistent miles, competitive pay, and a team that treats you like a professional.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-0.5 sm:gap-2">
              {benefits.map((benefit, i) => (
                <div
                  key={i}
                  className={`group flex items-center gap-1.5 sm:gap-2 transition-all duration-500 cursor-default
                    hover:bg-primary/5 rounded-md py-1 sm:py-1.5 px-1.5 sm:px-2 ${
                    benefitsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="w-3.5 sm:w-5 h-3.5 sm:h-5 rounded-full bg-green/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-2 sm:w-3 h-2 sm:h-3 text-green" />
                  </div>
                  <span className="text-foreground font-medium text-[9px] sm:text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OwnerOperatorSection;
