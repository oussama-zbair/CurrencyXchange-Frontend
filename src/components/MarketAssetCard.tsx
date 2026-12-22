import { useState } from "react";
import { Bitcoin, Coins, Gem } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ChangeBadge } from "@/components/ChangeBadge";
import { formatPrice, unitLabel } from "@/lib/marketFormat";
import type { MarketAsset, MarketUnit } from "@/types/markets";

interface MarketAssetCardProps {
  asset: MarketAsset;
  currencies: string[];
  defaultCurrency: string;
  onOpenChart: (asset: MarketAsset, currency: string, unit: MarketUnit) => void;
}

const icons: Record<string, typeof Coins> = { gold: Coins, silver: Gem, bitcoin: Bitcoin };

export const MarketAssetCard = ({
  asset,
  currencies,
  defaultCurrency,
  onOpenChart,
}: MarketAssetCardProps) => {
  const [currency, setCurrency] = useState(
    currencies.includes(defaultCurrency) ? defaultCurrency : "USD",
  );
  const [unit, setUnit] = useState<MarketUnit>(asset.units[0]);
  const Icon = icons[asset.id] ?? Coins;
  const quote = asset.quotes.find((q) => q.currency === currency && q.unit === unit);

  const open = () => onOpenChart(asset, currency, unit);

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className="hover:shadow-glow transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <CardContent className="p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <ToggleGroup
            type="single"
            size="sm"
            value={currency}
            onValueChange={(v) => v && setCurrency(v)}
            aria-label={`${asset.name} currency`}
          >
            {currencies.map((c) => (
              <ToggleGroupItem key={c} value={c} aria-label={c} className="max-md:min-h-11 max-md:min-w-11">
                {c}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {asset.units.length > 1 && (
            <ToggleGroup
              type="single"
              size="sm"
              value={unit}
              onValueChange={(v) => v && setUnit(v as MarketUnit)}
              aria-label={`${asset.name} unit`}
            >
              {asset.units.map((u) => (
                <ToggleGroupItem key={u} value={u} aria-label={unitLabel(u)} className="max-md:min-h-11 max-md:min-w-11">
                  {u}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
            <Icon className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">{asset.name}</h3>
            <p className="text-sm text-muted-foreground">{asset.symbol}</p>
          </div>
        </div>

        <div>
          <p className="text-3xl max-md:text-2xl font-bold text-foreground break-words">
            {formatPrice(quote?.price, currency)}
          </p>
          <p className="text-sm text-muted-foreground">{unitLabel(unit)}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ChangeBadge percent={quote?.changePercent ?? null} />
            <span className="text-xs text-muted-foreground">vs yesterday</span>
          </div>
          <span className="text-xs text-primary">View chart</span>
        </div>
      </CardContent>
    </Card>
  );
};
