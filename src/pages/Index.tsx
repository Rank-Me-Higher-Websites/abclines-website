import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import abcLogo from "@/assets/abc-logo.png";
import SocialProofBar from "@/components/SocialProofBar";
import OwnerOperatorSection from "@/components/OwnerOperatorSection";
import ShipperSection from "@/components/ShipperSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import FloatingCTA from "@/components/FloatingCTA";
import SectionDivider from "@/components/SectionDivider";
import WhyABCStrip from "@/components/WhyABCStrip";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <SocialProofBar />
      <SectionDivider variant="curve" fromColor="hsl(0 0% 17%)" toColor="hsl(0 0% 10%)" />
      <OwnerOperatorSection />
      <SectionDivider variant="slant" fromColor="hsl(0 0% 10%)" toColor="hsl(0 0% 7%)" />
      <WhyABCStrip />
      <SectionDivider variant="wave" fromColor="hsl(0 0% 7%)" toColor="hsl(0 0% 8%)" />
      <ShipperSection />
      <SectionDivider variant="curve" fromColor="hsl(0 0% 8%)" toColor="hsl(0 0% 10%)" />
      <TestimonialsSection />
      <SectionDivider variant="slant" fromColor="hsl(0 0% 10%)" toColor="hsl(0 0% 10%)" flip />
      <FAQSection />
      <SectionDivider variant="curve" fromColor="hsl(0 0% 10%)" toColor="hsl(0 0% 8%)" />
      <CTASection />
      <FloatingCTA />
      <div className="border-t border-border py-5 section-darker text-center">
        <img src={abcLogo} alt="ABC Lines logo" className="h-10 sm:h-14 w-auto mx-auto mb-2" />
        <p className="text-muted-foreground text-[10px] sm:text-xs mb-1.5">© {new Date().getFullYear()} ABC Lines. All rights reserved.</p>
        <div className="flex items-center justify-center gap-3 text-[10px] sm:text-xs text-muted-foreground">
          <Link to="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
          <span className="text-border">|</span>
          <Link to="/terms-of-service" className="hover:text-foreground transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
