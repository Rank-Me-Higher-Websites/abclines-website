import { Check, DollarSign, MapPin, Truck } from "lucide-react";
import OwnerOperatorForm from "./OwnerOperatorForm";
import driverWalking from "@/assets/driver-walking.jpg";
import truckCloseup from "@/assets/truck-closeup.jpg";

const benefits = [
  "2,500+ miles per week guaranteed",
  "No-touch dry van freight",
  "Home time that actually happens",
  "24/7 driver support (real humans)",
  "2022+ late-model equipment",
  "Direct deposit every Friday",
];

const OwnerOperatorSection = () => {
  return (
    <section id="drivers" className="section-dark py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-highlight text-sm font-bold uppercase tracking-wider">For Owner-Operators & CDL-A Drivers</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
            No BS. Just Miles, Money, and <span className="text-highlight">Respect.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4">
            Stop chasing loads. Start running consistent miles with steady pay, modern equipment, and a team that treats you like a professional.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Value Props */}
          <div>
            <div className="relative flex gap-4 mb-10">
              <div className="flex-1 rounded-2xl overflow-hidden">
                <img src={truckCloseup} alt="ABC Lines truck" className="w-full h-64 object-cover" />
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden mt-8">
                <img src={driverWalking} alt="ABC Lines driver" className="w-full h-64 object-cover" />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 stat-card rounded-2xl px-6 py-4 shadow-2xl flex gap-6">
                <div className="text-center">
                  <DollarSign className="w-4 h-4 text-highlight mx-auto mb-1" />
                  <p className="text-lg font-black text-highlight">$1,800</p>
                  <p className="text-[10px] text-muted-foreground">Weekly Avg</p>
                </div>
                <div className="text-center">
                  <MapPin className="w-4 h-4 text-highlight mx-auto mb-1" />
                  <p className="text-lg font-black text-highlight">2,500+</p>
                  <p className="text-[10px] text-muted-foreground">Miles/Week</p>
                </div>
                <div className="text-center">
                  <Truck className="w-4 h-4 text-highlight mx-auto mb-1" />
                  <p className="text-lg font-black text-highlight">2022+</p>
                  <p className="text-[10px] text-muted-foreground">Model Trucks</p>
                </div>
              </div>
            </div>

            <ul className="space-y-3 mt-12">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-highlight" />
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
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
