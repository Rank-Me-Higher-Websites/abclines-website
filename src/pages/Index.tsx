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
        <img src={abcLogo} alt="ABC Lines logo" className="h-24 sm:h-32 w-auto mx-auto mb-3" />
        <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} ABC Lines. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Index;
