import { useCallback, useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HeroSection } from "@/components/HeroSection";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import { MarketsSection } from "@/components/MarketsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BottomTabBar, type MobileTab } from "@/components/mobile/BottomTabBar";

const HASH_TABS: Record<string, MobileTab> = {
  "#home": "convert",
  "#converter": "convert",
  "#markets": "markets",
  "#about": "about",
  "#contact": "about",
};

export const tabFromHash = (hash: string): MobileTab => HASH_TABS[hash] ?? "convert";

const scrollToHash = (hash: string) => {
  const id = hash in HASH_TABS ? hash.slice(1) : "";
  const el = id ? document.getElementById(id) : null;
  if (el) el.scrollIntoView();
  else window.scrollTo(0, 0);
};

export const MobileShell = () => {
  const [tab, setTab] = useState<MobileTab>(() => tabFromHash(window.location.hash));
  const [pendingHash, setPendingHash] = useState<string | null>(window.location.hash);

  useEffect(() => {
    const onHashChange = () => {
      setTab(tabFromHash(window.location.hash));
      setPendingHash(window.location.hash);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (pendingHash === null) return;
    scrollToHash(pendingHash);
    setPendingHash(null);
  }, [pendingHash, tab]);

  const changeTab = useCallback((next: MobileTab) => {
    setTab(next);
    setPendingHash("");
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background pt-[env(safe-area-inset-top)] pb-[calc(4rem+env(safe-area-inset-bottom))] overflow-x-hidden">
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-card/90 px-4 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">CX</span>
          </div>
          <span className="font-bold text-lg text-foreground">CurrencyXchange</span>
        </div>
        <ThemeToggle className="h-11 w-11" />
      </header>
      <main>
        {tab === "convert" && (
          <>
            <HeroSection />
            <CurrencyConverter />
          </>
        )}
        {tab === "markets" && <MarketsSection />}
        {tab === "about" && (
          <>
            <div className="px-4 pt-4">
              <Button
                variant="outline"
                className="h-11 w-full"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </Button>
            </div>
            <AboutSection />
            <ContactSection />
            <Footer />
          </>
        )}
      </main>
      <BottomTabBar active={tab} onChange={changeTab} />
    </div>
  );
};
