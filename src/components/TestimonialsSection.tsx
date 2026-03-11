const driverTestimonials = [
  {
    name: "Marcus T.",
    role: "OTR Driver, 3 years with ABC",
    text: "Best company I've driven for. They actually keep their promises. Getting 2,600 miles a week consistently and home every weekend.",
    initials: "MT",
  },
  {
    name: "David R.",
    role: "Regional Driver, 1 year with ABC",
    text: "I was skeptical at first, but ABC Lines delivered. The equipment is top-notch, the dispatchers are professional, and my paycheck never disappoints.",
    initials: "DR",
  },
  {
    name: "James K.",
    role: "OTR Driver, 2 years with ABC",
    text: "After 15 years in trucking, ABC is the first company where I feel respected. No forced dispatch, no BS. Just good miles and good money.",
    initials: "JK",
  },
];

const shipperTestimonials = [
  {
    name: "Sarah M.",
    role: "Logistics Manager, Midwest Manufacturing Co.",
    text: "We switched to ABC Lines after years of missed pickups with our previous carrier. 6 months in — not a single late load. Their communication is exceptional.",
    initials: "SM",
  },
  {
    name: "Tom H.",
    role: "VP Supply Chain, FreshPack Foods",
    text: "Finding a reliable carrier for our temperature-sensitive freight was a nightmare until ABC. Their reefer fleet is modern and their drivers actually care about our product.",
    initials: "TH",
  },
];

const TestimonialCard = ({ t }: { t: { name: string; role: string; text: string; initials: string } }) => (
  <div className="bg-card-gradient border border-border rounded-2xl p-8">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, j) => (
        <svg key={j} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-foreground/90 leading-relaxed mb-6">"{t.text}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
        {t.initials}
      </div>
      <div>
        <p className="text-foreground font-semibold text-sm">{t.name}</p>
        <p className="text-muted-foreground text-xs">{t.role}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="section-dark py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-sm font-bold uppercase tracking-wider">Testimonials</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
            Trusted by Drivers <span className="text-highlight">& Shippers</span>
          </h2>
        </div>

        {/* Driver testimonials */}
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary" /> What Our Drivers Say
        </h3>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {driverTestimonials.map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>

        {/* Shipper testimonials */}
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary" /> What Our Shippers Say
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {shipperTestimonials.map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
