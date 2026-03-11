import { Check, DollarSign, MapPin, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AnimatedLines from "./AnimatedLines";
import OwnerOperatorForm from "./OwnerOperatorForm";
import driverWalking from "@/assets/driver-walking.jpg";
import truckCloseup from "@/assets/truck-closeup.jpg";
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
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal();
  const { ref: benefitsRef, isVisible: benefitsVisible } = useScrollReveal<HTMLUListElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formOffset, setFormOffset] = useState(0);

  useEffect(() => {
    const updateFormPosition = () => {
      if (window.innerWidth < 1024) {
        setFormOffset(0);
        return;
      }

      const section = sectionRef.current;
      const leftCol = leftColRef.current;
      const form = formRef.current;

      if (!section || !leftCol || !form) return;

      const sectionTop = section.offsetTop;
      const leftColHeight = leftCol.offsetHeight;
      const formHeight = form.offsetHeight;
      const maxTravel = Math.max(leftColHeight - formHeight - 24, 0);
      const scrollProgress = window.scrollY - sectionTop + 80;
      const nextOffset = Math.max(0, Math.min(scrollProgress, maxTravel));

      setFormOffset(nextOffset);
    };

    updateFormPosition();
    window.addEventListener("scroll", updateFormPosition, { passive: true });
    window.addEventListener("resize", updateFormPosition);

    return () => {
      window.removeEventListener("scroll", updateFormPosition);
      window.removeEventListener("resize", updateFormPosition);
    };
  }, []);

  return (
    <section ref={sectionRef} id="drivers" className="section-dark py-10 sm:py-16 relative dot-pattern">
      <AnimatedLines variant="grid" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div
          ref={headingRef}
          className={`text-center mb-8 sm:mb-16 transition-all duration-700 ${
            headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-6 sm:w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-[10px] sm:text-sm font-bold uppercase tracking-wider">For Owner-Operators & CDL-A Drivers</span>
            <div className="w-6 sm:w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-tight">
            No BS. Just Miles, Money, and <span className="text-highlight">Respect.</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto mt-2 sm:mt-4">
            Stop chasing loads. Start running consistent miles with competitive pay, modern equipment, and a team that treats you like a professional.
          </p>
        </div>

        <div id="driver-form" className="scroll-mt-16" />
        <div ref={rowRef} className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Value Props */}
          <div ref={leftColRef}>
            <div
              ref={contentRef}
              className={`relative flex gap-2.5 sm:gap-4 mb-12 sm:mb-14 overflow-hidden rounded-xl sm:rounded-2xl transition-all duration-700 ${
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {/* Scoped glow effect clipped to the image block */}
              <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full bg-[radial-gradient(ellipse,hsl(var(--glow-red)/0.12)_0%,transparent_70%)]" />
              </div>
              <div className="group flex-1 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer relative">
                <img src={truckCloseup} alt="ABC Lines truck" className="w-full h-52 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <div className="group flex-1 rounded-xl sm:rounded-2xl overflow-hidden mt-4 sm:mt-8 cursor-pointer relative">
                <img src={driverWalking} alt="ABC Lines driver" className="w-full h-52 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <div className="absolute bottom-3 lg:-bottom-6 left-1/2 -translate-x-1/2 rounded-xl sm:rounded-2xl px-4 sm:px-8 py-3 sm:py-5 flex gap-4 sm:gap-8 bg-gradient-to-r from-background via-card to-background border border-border/60 shadow-[0_4px_20px_-4px_hsl(0_72%_51%/0.2)] lg:shadow-[0_8px_40px_-8px_hsl(0_72%_51%/0.25)] backdrop-blur-sm hover:shadow-[0_12px_50px_-8px_hsl(0_72%_51%/0.35)] transition-shadow duration-300">
                <div className="text-center group cursor-default">
                  <div className="w-7 sm:w-9 h-7 sm:h-9 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-1 sm:mb-1.5 group-hover:bg-primary/20 transition-colors duration-300">
                    <DollarSign className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-highlight group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-sm sm:text-xl font-black text-highlight">80%</p>
                  <p className="text-[8px] sm:text-[10px] text-muted-foreground font-medium">Gross Revenue</p>
                </div>
                <div className="w-px bg-border/50 self-stretch" />
                <div className="text-center group cursor-default">
                  <div className="w-7 sm:w-9 h-7 sm:h-9 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-1 sm:mb-1.5 group-hover:bg-primary/20 transition-colors duration-300">
                    <MapPin className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-highlight group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-sm sm:text-xl font-black text-highlight">50</p>
                  <p className="text-[8px] sm:text-[10px] text-muted-foreground font-medium">States</p>
                </div>
                <div className="w-px bg-border/50 self-stretch" />
                <div className="text-center group cursor-default">
                  <div className="w-7 sm:w-9 h-7 sm:h-9 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-1 sm:mb-1.5 group-hover:bg-primary/20 transition-colors duration-300">
                    <Truck className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-highlight group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-sm sm:text-xl font-black text-highlight">$8K+</p>
                  <p className="text-[8px] sm:text-[10px] text-muted-foreground font-medium">Weekly Gross</p>
                </div>
              </div>
            </div>

            <ul
              ref={benefitsRef}
              className="space-y-2 sm:space-y-3 mt-10 sm:mt-12 accent-line-left"
            >
              {benefits.map((benefit, i) => (
                <li
                  key={i}
                  className={`group flex items-center gap-2.5 sm:gap-3 transition-all duration-500 cursor-default
                    hover:translate-x-2 hover:bg-primary/5 rounded-lg py-1.5 sm:py-2 px-2 sm:px-3 -ml-2 sm:-ml-3 ${
                    benefitsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                    <Check className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-highlight" />
                  </div>
                  <span className="text-foreground font-medium text-xs sm:text-base group-hover:text-highlight transition-colors duration-300">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Form */}
          <div className="lg:self-start">
            <div
              ref={formRef}
              className="will-change-transform"
              style={{ transform: `translate3d(0, ${formOffset}px, 0)` }}
            >
              <OwnerOperatorForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OwnerOperatorSection;
