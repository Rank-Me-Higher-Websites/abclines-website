import { Check, DollarSign, MapPin, Truck } from "lucide-react";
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

  return (
    <section id="drivers" className="section-dark py-12 sm:py-24 relative glow-accent dot-pattern overflow-hidden">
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
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left - Value Props */}
          <div>
            <div
              ref={contentRef}
              className={`relative flex gap-2.5 sm:gap-4 mb-8 sm:mb-10 transition-all duration-700 ${
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="group flex-1 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer relative">
                <img src={truckCloseup} alt="ABC Lines truck" className="w-full h-36 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <div className="group flex-1 rounded-xl sm:rounded-2xl overflow-hidden mt-4 sm:mt-8 cursor-pointer relative">
                <img src={driverWalking} alt="ABC Lines driver" className="w-full h-36 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 stat-card rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2.5 sm:py-4 shadow-2xl flex gap-3 sm:gap-6">
                <div className="text-center">
                  <DollarSign className="w-3 sm:w-4 h-3 sm:h-4 text-highlight mx-auto mb-0.5 sm:mb-1" />
                  <p className="text-sm sm:text-lg font-black text-highlight">80%</p>
                  <p className="text-[8px] sm:text-[10px] text-muted-foreground">Gross Revenue</p>
                </div>
                <div className="text-center">
                  <MapPin className="w-3 sm:w-4 h-3 sm:h-4 text-highlight mx-auto mb-0.5 sm:mb-1" />
                  <p className="text-sm sm:text-lg font-black text-highlight">50</p>
                  <p className="text-[8px] sm:text-[10px] text-muted-foreground">States</p>
                </div>
                <div className="text-center">
                  <Truck className="w-3 sm:w-4 h-3 sm:h-4 text-highlight mx-auto mb-0.5 sm:mb-1" />
                  <p className="text-sm sm:text-lg font-black text-highlight">$8K+</p>
                  <p className="text-[8px] sm:text-[10px] text-muted-foreground">Weekly Gross</p>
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
                  className={`flex items-center gap-2.5 sm:gap-3 transition-all duration-500 ${
                    benefitsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-highlight" />
                  </div>
                  <span className="text-foreground font-medium text-xs sm:text-base">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Form */}
          <OwnerOperatorForm />
        </div>
      </div>
    </section>
  );
};

export default OwnerOperatorSection;
