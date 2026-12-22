import { ArrowLeftRight, Info, LineChart } from "lucide-react";
import { cn } from "@/lib/utils";

export type MobileTab = "convert" | "markets" | "about";

const tabs = [
  { id: "convert", label: "Convert", Icon: ArrowLeftRight },
  { id: "markets", label: "Markets", Icon: LineChart },
  { id: "about", label: "About", Icon: Info },
] as const;

interface BottomTabBarProps {
  active: MobileTab;
  onChange: (tab: MobileTab) => void;
}

export const BottomTabBar = ({ active, onChange }: BottomTabBarProps) => (
  <nav
    aria-label="Primary"
    className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-card/90 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
  >
    <ul className="grid grid-cols-3">
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <li key={id}>
            <button
              type="button"
              onClick={() => onChange(id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs font-medium transition-smooth",
                isActive ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  </nav>
);
