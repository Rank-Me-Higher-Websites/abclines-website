import Navbar from "@/components/Navbar" // remove
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <WhyChooseUs />
      <BenefitsSection />
      <TestimonialsSection />
      <CTASection />
      <FloatingCTA />
      {/* Minimal footer - no nav */}
      <div className="border-t border-border py-8 section-darker text-center">
        <div className="border border-foreground/30 rounded-lg px-3 py-1.5 inline-block mb-3">
          <span className="text-foreground font-extrabold text-lg tracking-tight">ABC</span>
          <span className="block text-foreground/60 text-[10px] font-semibold tracking-[0.25em] -mt-1">LINES</span>
        </div>
        <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} ABC Lines. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Index;
