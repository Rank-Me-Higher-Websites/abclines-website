import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const driverTestimonials = [
  {
    name: "Marcus T.",
    role: "OTR Owner-Operator",
    text: "Best company I've worked with. They keep their promises — consistent miles, on-time pay, and real support when you need it.",
    initials: "MT",
  },
  {
    name: "James R.",
    role: "Regional Driver",
    text: "I was skeptical at first, but ABC Lines delivered. The equipment is well-maintained, dispatchers are professional, and I'm home when they say I'll be home.",
    initials: "JR",
  },
  {
    name: "Carlos M.",
    role: "OTR Driver",
    text: "After years in trucking, ABC is the first company where I feel respected. No forced dispatch, no games. Just good miles and honest communication.",
    initials: "CM",
  },
];

const shipperTestimonials = [
  {
    name: "Sarah K.",
    role: "Logistics Manager",
    text: "We switched to ABC Lines after dealing with missed pickups from other carriers. Since then — reliable service and exceptional communication every time.",
    initials: "SK",
  },
  {
    name: "David L.",
    role: "Supply Chain Director",
    text: "Finding a carrier that actually shows up on time and communicates proactively was a challenge until we partnered with ABC Lines.",
    initials: "DL",
  },
];

const TestimonialCard = ({ t }: { t: { name: string; role: string; text: string; initials: string } }) => (
  <div className="bg-card-gradient border border-border rounded-xl sm:rounded-2xl p-4 sm:p-8 card-hover flex flex-col h-full">
    <div className="flex gap-1 mb-2 sm:mb-4">
      {[...Array(5)].map((_, j) => (
        <svg key={j} className="w-3 sm:w-4 h-3 sm:h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-foreground/90 leading-relaxed mb-3 sm:mb-6 text-xs sm:text-base flex-1">"{t.text}"</p>
    <div className="flex items-center gap-2.5 sm:gap-3 mt-auto">
      <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-[10px] sm:text-sm font-bold">
        {t.initials}
      </div>
      <div>
        <p className="text-foreground font-semibold text-xs sm:text-sm">{t.name}</p>
        <p className="text-muted-foreground text-[9px] sm:text-xs">{t.role}</p>
      </div>
    </div>
  </div>
);

const MobileCarousel = ({ items, label }: { items: typeof driverTestimonials; label: string }) => {
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <h3 className="text-sm sm:text-lg font-bold text-foreground mb-2.5 sm:mb-4 flex items-center gap-2">
        <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-primary" /> {label}
      </h3>

      {/* Mobile carousel */}
      <div className="md:hidden">
        <div className="overflow-hidden">
          <TestimonialCard t={items[current]} />
        </div>
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-3 sm:mt-4">
          <button
            onClick={() => setCurrent((p) => (p - 1 + items.length) % items.length)}
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-accent transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-foreground" />
          </button>
          <div className="flex gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-muted-foreground/30"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrent((p) => (p + 1) % items.length)}
            className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-accent transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-foreground" />
          </button>
        </div>
      </div>

      {/* Desktop grid */}
      <div className={`hidden md:grid gap-6 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {items.map((t, i) => <TestimonialCard key={i} t={t} />)}
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-dark py-10 sm:py-16 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/3 blur-3xl" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-8 sm:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-6 sm:w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-[10px] sm:text-sm font-bold uppercase tracking-wider">What People Say</span>
            <div className="w-6 sm:w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black">
            Trusted by Drivers <span className="text-highlight">& Shippers</span>
          </h2>
          <p className="text-muted-foreground text-[10px] sm:text-sm mt-2 sm:mt-3">* Representative testimonials based on driver and shipper feedback</p>
        </div>

        <div className="space-y-6 sm:space-y-12">
          <MobileCarousel items={driverTestimonials} label="What Our Drivers Say" />
          <MobileCarousel items={shipperTestimonials} label="What Our Shippers Say" />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
