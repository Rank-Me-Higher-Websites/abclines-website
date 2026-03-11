import { ArrowRight, Phone } from "lucide-react";

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="#apply"
        className="w-14 h-14 rounded-full bg-primary flex items-center justify-center glow-red hover:scale-110 transition-transform shadow-xl"
        aria-label="Apply now"
      >
        <ArrowRight className="w-6 h-6 text-primary-foreground" />
      </a>
      <a
        href="tel:16302965235"
        className="w-14 h-14 rounded-full bg-secondary border border-border flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
        aria-label="Call us"
      >
        <Phone className="w-5 h-5 text-foreground" />
      </a>
    </div>
  );
};

export default FloatingCTA;
