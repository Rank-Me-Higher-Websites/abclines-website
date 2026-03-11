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
        <img src={abcLogo} alt="ABC Lines logo" className="h-14 sm:h-20 lg:h-24 w-auto mx-auto mb-3" />
        <p className="text-muted-foreground text-xs mb-2">© {new Date().getFullYear()} ABC Lines. All rights reserved.</p>
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
          <span className="text-border">|</span>
          <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  );
};

export default Index;
