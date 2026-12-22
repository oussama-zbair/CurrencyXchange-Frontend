import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import { MarketsSection } from "@/components/MarketsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { MobileShell } from "@/components/mobile/MobileShell";
import { useIsMobile } from "@/hooks/use-mobile";

const Index = () => {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileShell />;
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <CurrencyConverter />
        <MarketsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
