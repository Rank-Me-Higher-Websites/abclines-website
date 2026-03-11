import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Truck, Package, HelpCircle } from "lucide-react";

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
  { q: "What type of freight do you haul?", a: "We specialize in dry van full truckload (FTL) freight — no-touch, no hazmat. Our professional drivers ensure proper load securement on every haul with a dedicated account manager for direct communication." },
];

const FAQColumn = ({ title, icon: Icon, faqs, prefix, delay }: { title: string; icon: typeof Truck; faqs: typeof driverFAQs; prefix: string; delay: number }) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-foreground">{title}</h3>
      </div>
      <Accordion type="single" collapsible className="space-y-2.5">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`${prefix}-${i}`}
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
  );
};

const FAQSection = () => {
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();

  return (
    <section className="section-dark py-10 sm:py-16 relative dot-pattern glow-accent">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div
          ref={headingRef}
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${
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

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto">
          <FAQColumn title="For Drivers" icon={Truck} faqs={driverFAQs} prefix="driver" delay={100} />
          <FAQColumn title="For Shippers" icon={Package} faqs={shipperFAQs} prefix="shipper" delay={250} />
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
