import HeroSection from "@/components/HeroSection";
import SocialProofBar from "@/components/SocialProofBar";
import OwnerOperatorSection from "@/components/OwnerOperatorSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import FloatingCTA from "@/components/FloatingCTA";
import SectionDivider from "@/components/SectionDivider";
import WhyABCStrip from "@/components/WhyABCStrip";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <SocialProofBar />
      <SectionDivider variant="curve" fromColor="hsl(0 0% 17%)" toColor="hsl(0 0% 10%)" />
      <OwnerOperatorSection />
      <SectionDivider variant="slant" fromColor="hsl(0 0% 10%)" toColor="hsl(0 0% 7%)" />
      <WhyABCStrip />
      <SectionDivider variant="wave" fromColor="hsl(0 0% 7%)" toColor="hsl(0 0% 10%)" />
      <TestimonialsSection />
      <SectionDivider variant="slant" fromColor="hsl(0 0% 10%)" toColor="hsl(0 0% 10%)" flip />
      <FAQSection />
      <SectionDivider variant="curve" fromColor="hsl(0 0% 10%)" toColor="hsl(0 0% 8%)" />
      <CTASection />
      <FloatingCTA />
      <Footer />
    </div>
  );
};

export default Index;
