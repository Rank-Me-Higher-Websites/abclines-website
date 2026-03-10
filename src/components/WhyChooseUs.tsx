import { Check, DollarSign, MapPin, Truck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import driverWalking from "@/assets/driver-walking.jpg";
import truckCloseup from "@/assets/truck-closeup.jpg";

const WhyChooseUs = () => {
  const benefits = [
    "2,500+ miles per week guaranteed",
    "No-touch dry van freight",
    "Home time that actually happens",
    "24/7 driver support (real humans)",
  ];

  return (
    <section id="about" className="section-dark py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Images */}
          <div className="relative flex gap-4">
            <div className="flex-1 rounded-2xl overflow-hidden">
              <img src={truckCloseup} alt="ABC Lines truck" className="w-full h-96 object-cover" />
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden mt-12">
              <img src={driverWalking} alt="ABC Lines driver" className="w-full h-96 object-cover" />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 stat-card rounded-2xl px-8 py-5 shadow-2xl flex gap-8">
              <div className="text-center">
                <DollarSign className="w-5 h-5 text-highlight mx-auto mb-1" />
                <p className="text-xl font-black text-highlight">$1,800</p>
                <p className="text-xs text-muted-foreground">Weekly Avg</p>
              </div>
              <div className="text-center">
                <MapPin className="w-5 h-5 text-highlight mx-auto mb-1" />
                <p className="text-xl font-black text-highlight">2,500+</p>
                <p className="text-xs text-muted-foreground">Miles/Week</p>
              </div>
              <div className="text-center">
                <Truck className="w-5 h-5 text-highlight mx-auto mb-1" />
                <p className="text-xl font-black text-highlight">2022+</p>
                <p className="text-xs text-muted-foreground">Model Trucks</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-primary" />
              <span className="text-highlight text-sm font-bold uppercase tracking-wider">Why Drivers Choose Us</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6">
              No BS. Just Miles, Money, and Respect.
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Tired of carriers that promise the moon and deliver headaches? We get it.
              At ABC Lines, you get what you signed up for:{" "}
              <span className="text-foreground font-semibold">steady dry van freight</span>,{" "}
              <span className="text-highlight font-semibold">modern equipment</span>,
              and a dispatch team that treats you like a professional – not a number.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-highlight" />
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button variant="hero" size="lg" className="px-8 py-6 text-base" asChild>
              <a href="#apply">
                See Open Positions
                <ArrowRight className="w-5 h-5 ml-1" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
