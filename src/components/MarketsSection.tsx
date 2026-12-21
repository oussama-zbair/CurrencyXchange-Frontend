import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MarketAssetCard } from "@/components/MarketAssetCard";
import { MarketHistoryDialog } from "@/components/MarketHistoryDialog";
import { CurrencyPairsTable } from "@/components/CurrencyPairsTable";
import { useMarketAssets, useMarketPairs, useUserCurrency } from "@/hooks/useMarkets";
import type { MarketAsset, MarketUnit } from "@/types/markets";

interface ChartSelection {
  asset: MarketAsset;
  currency: string;
  unit: MarketUnit;
}

export const MarketsSection = () => {
  const userCurrency = useUserCurrency();
  const assets = useMarketAssets(userCurrency.data, userCurrency.isFetched);
  const pairs = useMarketPairs();
  const [selection, setSelection] = useState<ChartSelection | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const asOf = assets.data?.asOf ?? pairs.data?.asOf;
  const currencies = assets.data?.currencies ?? ["USD", "EUR"];

  const openChart = (asset: MarketAsset, currency: string, unit: MarketUnit) => {
    setSelection({ asset, currency, unit });
    setDialogOpen(true);
  };

  const renderAssets = () => {
    if (assets.isError) {
      return (
        <Card>
          <CardContent className="p-6 flex flex-col items-center gap-3">
            <p className="text-muted-foreground">Could not load market prices.</p>
            <Button variant="outline" size="sm" onClick={() => assets.refetch()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      );
    }
    if (!assets.data) {
      return (
        <div className="grid md:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      );
    }
    if (assets.data.assets.length === 0) {
      return (
        <Card>
          <CardContent className="p-6 text-center text-muted-foreground">
            Market prices are not available right now.
          </CardContent>
        </Card>
      );
    }
    return (
      <div className="grid md:grid-cols-3 gap-6">
        {assets.data.assets.map((asset) => (
          <MarketAssetCard
            key={asset.id}
            asset={asset}
            currencies={assets.data.currencies}
            defaultCurrency={userCurrency.data ?? "USD"}
            onOpenChart={openChart}
          />
        ))}
      </div>
    );
  };

  const renderPairs = () => {
    if (pairs.isError) {
      return (
        <Card>
          <CardContent className="p-6 flex flex-col items-center gap-3">
            <p className="text-muted-foreground">Could not load currency pairs.</p>
            <Button variant="outline" size="sm" onClick={() => pairs.refetch()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      );
    }
    if (!pairs.data) return <Skeleton className="h-80 w-full" />;
    return <CurrencyPairsTable pairs={pairs.data.pairs} userCurrency={userCurrency.data} />;
  };

  return (
    <section id="markets" className="py-20 bg-muted/30 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Markets</h2>
          <p className="text-xl text-muted-foreground">
            Gold, silver, Bitcoin and major currencies. Daily prices from free public data.
          </p>
          {asOf && <p className="text-sm text-muted-foreground mt-2">As of {asOf}</p>}
        </div>

        <div className="space-y-8">
          {renderAssets()}
          {renderPairs()}
        </div>
      </div>

      <MarketHistoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        asset={selection?.asset ?? null}
        currency={selection?.currency ?? "USD"}
        unit={selection?.unit ?? "oz"}
        currencies={currencies}
      />
    </section>
  );
};
