import HeroSection from "@/components/HeroSection";
import abcLogo from "@/assets/abc-logo.png";
import SocialProofBar from "@/components/SocialProofBar";
import OwnerOperatorSection from "@/components/OwnerOperatorSection";
import ShipperSection from "@/components/ShipperSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import FloatingCTA from "@/components/FloatingCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <SocialProofBar />
      <OwnerOperatorSection />
      <ShipperSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <FloatingCTA />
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
