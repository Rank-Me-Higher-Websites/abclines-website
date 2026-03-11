import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const driverFAQs = [
  { q: "What's the pay structure?", a: "We offer competitive per-mile pay based on experience, with consistent weekly earnings. Direct deposit hits every Friday. No hold-backs, no surprises." },
  { q: "What kind of equipment do you run?", a: "We maintain a modern fleet that's regularly serviced and updated. All trucks come equipped with the essentials drivers need for comfort on the road." },
  { q: "How often do I get home?", a: "OTR drivers get regular home time. Regional drivers are home every weekend. We plan routes around your schedule." },
  { q: "Do I need my own authority?", a: "No. You can drive under our authority. Owner-operators with their own MC# are also welcome — we offer competitive lease-on packages." },
  { q: "What's the onboarding process?", a: "Apply → Phone screen (same day) → Background check & MVR → Orientation (paid) → On the road. Most drivers are rolling within days." },
];

const shipperFAQs = [
  { q: "What areas do you service?", a: "We cover all 50 states with strong lane density nationwide. Based out of Woodridge, IL with over 5 years of experience." },
  { q: "How fast can you give me a rate?", a: "We provide quotes within 24 hours after reviewing your shipment details and requirements." },
  { q: "What's your on-time delivery rate?", a: "99.2% on-time across all service types. We GPS-track every load and proactively communicate any updates." },
  { q: "How does onboarding work?", a: "Send us your requirements → We return completed docs promptly → Get set up in your system → First load within the week." },
];

const FAQSection = () => {
  return (
    <section className="section-dark py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-xs sm:text-sm font-bold uppercase tracking-wider">Frequently Asked Questions</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black">
            Got Questions? <span className="text-highlight">We've Got Answers.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto">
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
      </div>
    </section>
  );
};

export default FAQSection;
