import { ArrowUp, Phone } from "lucide-react";

const FloatingCTA = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 sm:gap-3">
      <button
        onClick={scrollToTop}
        className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-primary flex items-center justify-center glow-red hover:scale-110 transition-transform shadow-xl cursor-pointer"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 sm:w-6 h-5 sm:h-6 text-primary-foreground" />
      </button>
      <a
        href="tel:16302965235"
        className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-green flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
        style={{ boxShadow: '0 0 15px hsl(142 60% 45% / 0.3)' }}
        aria-label="Call us"
      >
        <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-foreground" />
      </a>
    </div>
  );
};

export default FloatingCTA;
