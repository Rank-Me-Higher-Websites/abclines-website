import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="border border-foreground/30 rounded-lg px-3 py-1.5">
            <span className="text-foreground font-extrabold text-lg tracking-tight">ABC</span>
            <span className="block text-foreground/60 text-[10px] font-semibold tracking-[0.25em] -mt-1">LINES</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
          <a href="#home" className="hover:text-foreground transition-colors">Home</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#careers" className="hover:text-foreground transition-colors">Careers</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <a href="tel:6302965235" className="hidden sm:flex items-center gap-2 text-foreground/80 text-sm font-medium hover:text-foreground transition-colors">
            <Phone className="w-4 h-4" />
            (630) 296-5235
          </a>
          <Button variant="hero" size="lg" asChild>
            <a href="#apply">Apply Now</a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
