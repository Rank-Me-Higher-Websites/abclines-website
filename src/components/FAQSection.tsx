import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const driverFAQs = [
  { q: "What's the pay structure?", a: "Drivers earn $0.55–$0.65 CPM based on experience, with weekly averages of $1,400–$1,800. Direct deposit hits every Friday. No hold-backs, no surprises." },
  { q: "What kind of equipment do you run?", a: "All 2022+ model trucks — Freightliner Cascadias and Kenworth T680s. APUs, inverters, refrigerators standard in every unit." },
  { q: "How often do I get home?", a: "OTR drivers get weekly home time. Regional drivers are home every weekend. We plan routes around your schedule." },
  { q: "Do I need my own authority?", a: "No. You can drive under our authority. Owner-operators with their own MC# are also welcome — we offer competitive lease-on packages." },
  { q: "What's the onboarding process?", a: "Apply → Phone screen (same day) → Background check & MVR → Orientation (2 days, paid) → On the road. Most drivers are rolling within 5-7 days." },
];

const shipperFAQs = [
  { q: "What areas do you service?", a: "We run 48 states with strong lane density in the Midwest, Southeast, and Texas corridors. Cross-border Canada available on select lanes." },
  { q: "How fast can you give me a rate?", a: "Spot quotes within 2 hours. Contract rates within 24 hours after reviewing your lane data and volume." },
  { q: "What's your on-time delivery rate?", a: "98.5% on-time across all service types. We GPS-track every load and proactively communicate delays before they become problems." },
  { q: "Do you carry cargo insurance?", a: "Yes — $1M cargo insurance on every load, plus additional coverage available for high-value freight. Full certificate provided before pickup." },
  { q: "How does onboarding work?", a: "Send us your carrier packet requirements → We return completed docs within 24 hours → Set up in your TMS → First load within the week." },
];

const FAQSection = () => {
  return (
    <section className="section-dark py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-sm font-bold uppercase tracking-wider">Frequently Asked Questions</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
            Got Questions? <span className="text-highlight">We've Got Answers.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Driver FAQs */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              For Drivers
            </h3>
            <Accordion type="single" collapsible className="space-y-2">
              {driverFAQs.map((faq, i) => (
                <AccordionItem key={i} value={`driver-${i}`} className="bg-card-gradient border border-border rounded-xl px-5">
                  <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Shipper FAQs */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              For Shippers
            </h3>
            <Accordion type="single" collapsible className="space-y-2">
              {shipperFAQs.map((faq, i) => (
                <AccordionItem key={i} value={`shipper-${i}`} className="bg-card-gradient border border-border rounded-xl px-5">
                  <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed">{faq.a}</AccordionContent>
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
