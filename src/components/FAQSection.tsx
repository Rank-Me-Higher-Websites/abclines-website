import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Truck } from "lucide-react";
import ContactForm from "./ContactForm";

const driverFAQs = [
  { q: "What's the pay structure?", a: "80% of gross revenue. Expect 2,500–3,500 weekly miles with gross around $8K/week. Plus a $2,000 sign-up bonus, $2,500 unlimited referral bonus per driver, and clean inspection bonuses." },
  { q: "What kind of freight and equipment?", a: "Dry van freight only — no-touch. We provide ELD, PrePass, and fuel cards. Cargo and liability insurance are included." },
  { q: "What are the requirements?", a: "Minimum 2 years CDL-A experience required. This is a 1099 position — you'll need a business corporation. There's a $2,500 escrow." },
  { q: "What services does ABC Lines provide?", a: "24/7 dispatch with top dispatchers, safety service, cargo insurance, liability insurance, ELD, PrePass, and fuel cards — all included." },
  { q: "What's the onboarding process?", a: "Apply → Phone screen (same day) → Background check & MVR → Orientation → On the road. Most drivers are rolling within days." },
];

const FAQSection = () => {
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: faqRef, isVisible: faqVisible } = useScrollReveal();

  return (
    <section className="section-dark py-6 sm:py-10 relative dot-pattern glow-accent">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div
          ref={headingRef}
          className={`text-center mb-8 sm:mb-10 transition-all duration-700 ${
            headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-xs sm:text-sm font-bold uppercase tracking-wider">Frequently Asked Questions</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black mb-3">
            Got Questions? <span className="text-highlight">We've Got Answers.</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Everything you need to know about partnering with ABC Lines.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto items-start">
          <div
            ref={faqRef}
            className={`transition-all duration-700 ${faqVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-green/10 border border-green/20 flex items-center justify-center">
                <Truck className="w-5 h-5 text-green" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground">For Drivers</h3>
            </div>
            <Accordion type="single" collapsible className="space-y-2.5">
              {driverFAQs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`driver-${i}`}
                  className="bg-card-gradient border border-border/60 rounded-xl px-4 sm:px-5 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_15px_-5px_hsl(var(--primary)/0.15)] data-[state=open]:border-primary/40 data-[state=open]:shadow-[0_0_20px_-5px_hsl(var(--primary)/0.2)]"
                >
                  <AccordionTrigger className="text-left text-xs sm:text-sm font-semibold hover:no-underline py-4 [&[data-state=open]]:text-primary transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:sticky lg:top-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
