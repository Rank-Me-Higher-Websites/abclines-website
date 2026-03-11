import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const driverFAQs = [
  { q: "What's the pay structure?", a: "80% of gross revenue. Expect 2,500–3,500 weekly miles with gross around $8K/week. Plus a $2,000 sign-up bonus, $2,500 unlimited referral bonus per driver, and clean inspection bonuses." },
  { q: "What kind of freight and equipment?", a: "Dry van freight only — no-touch. We provide ELD, PrePass, and fuel cards. Cargo and liability insurance are included." },
  { q: "What are the requirements?", a: "Minimum 2 years CDL-A experience required. This is a 1099 position — you'll need a business corporation. There's a $2,500 escrow." },
  { q: "What services does ABC Lines provide?", a: "24/7 dispatch with top dispatchers, safety service, cargo insurance, liability insurance, ELD, PrePass, and fuel cards — all included." },
  { q: "What's the onboarding process?", a: "Apply → Phone screen (same day) → Background check & MVR → Orientation → On the road. Most drivers are rolling within days." },
];

const shipperFAQs = [
  { q: "What areas do you service?", a: "We cover all 50 states with strong lane density nationwide. Based out of Woodridge, IL with over 5 years of experience." },
  { q: "How fast can you give me a rate?", a: "We provide quotes within 24 hours after reviewing your shipment details and requirements." },
  { q: "What's your on-time delivery rate?", a: "99.2% on-time across all service types. We GPS-track every load and proactively communicate any updates." },
  { q: "How does onboarding work?", a: "Send us your requirements → We return completed docs promptly → Get set up in your system → First load within the week." },
];

const FAQSection = () => {
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal();

  return (
    <section className="section-dark py-16 sm:py-24 relative dot-pattern">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div
          ref={headingRef}
          className={`text-center mb-10 sm:mb-16 transition-all duration-700 ${
            headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-xs sm:text-sm font-bold uppercase tracking-wider">Frequently Asked Questions</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black">
            Got Questions? <span className="text-highlight">We've Got Answers.</span>
          </h2>
        </div>

        <div
          ref={contentRef}
          className={`grid md:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto transition-all duration-700 delay-200 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              For Drivers
            </h3>
            <Accordion type="single" collapsible className="space-y-2">
              {driverFAQs.map((faq, i) => (
                <AccordionItem key={i} value={`driver-${i}`} className="bg-card-gradient border border-border rounded-xl px-4 sm:px-5">
                  <AccordionTrigger className="text-left text-xs sm:text-sm font-semibold hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              For Shippers
            </h3>
            <Accordion type="single" collapsible className="space-y-2">
              {shipperFAQs.map((faq, i) => (
                <AccordionItem key={i} value={`shipper-${i}`} className="bg-card-gradient border border-border rounded-xl px-4 sm:px-5">
                  <AccordionTrigger className="text-left text-xs sm:text-sm font-semibold hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* CTA below FAQs */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-8 sm:mt-14">
          <Button variant="hero" size="lg" className="px-6 sm:px-10 py-4 sm:py-6 text-sm sm:text-base justify-center" asChild>
            <a href="#driver-form">
              Apply as Owner-Operator
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" className="px-6 sm:px-10 py-4 sm:py-6 text-sm sm:text-base justify-center" asChild>
            <a href="#shipper-form">
              Request a Shipping Quote
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
            </a>
          </Button>
        </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
