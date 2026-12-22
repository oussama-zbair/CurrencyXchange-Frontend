import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { format, parseISO } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { ChangeBadge } from "@/components/ChangeBadge";
import { useMarketHistory } from "@/hooks/useMarkets";
import { formatPrice, unitLabel } from "@/lib/marketFormat";
import type { MarketAsset, MarketRange, MarketUnit } from "@/types/markets";

interface MarketHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  asset: MarketAsset | null;
  currency: string;
  unit: MarketUnit;
  currencies: string[];
}

const chartConfig = {
  price: { label: "Price", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export const MarketHistoryDialog = ({
  open,
  onOpenChange,
  asset,
  currency: initialCurrency,
  unit: initialUnit,
  currencies,
}: MarketHistoryDialogProps) => {
  const [range, setRange] = useState<MarketRange>("30d");
  const [currency, setCurrency] = useState(initialCurrency);
  const [unit, setUnit] = useState<MarketUnit>(initialUnit);

  useEffect(() => {
    if (open) {
      setCurrency(initialCurrency);
      setUnit(initialUnit);
      setRange("30d");
    }
  }, [open, initialCurrency, initialUnit]);

  const query = useMarketHistory(
    { asset: asset?.id ?? "", range, currency, unit },
    open && !!asset,
  );
  const data = query.data;
  const points = data?.points ?? [];
  const prices = points.map((p) => p.price);
  const low = prices.length ? Math.min(...prices) : null;
  const high = prices.length ? Math.max(...prices) : null;

  const tick = (d: string) => {
    try {
      return format(parseISO(d), range === "1y" ? "MMM yy" : "MMM d");
    } catch {
      return d;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-md:w-[calc(100vw-1.5rem)] max-md:max-h-[90dvh] max-md:overflow-y-auto max-md:p-4">
        <DialogHeader>
          <DialogTitle>{asset?.name ?? "Price history"}</DialogTitle>
          <DialogDescription>
            Price history {asset ? unitLabel(unit) : ""} in {currency}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ToggleGroup
              type="single"
              size="sm"
              value={currency}
              onValueChange={(v) => v && setCurrency(v)}
              aria-label="Currency"
            >
              {currencies.map((c) => (
                <ToggleGroupItem key={c} value={c} aria-label={c} className="max-md:min-h-11 max-md:min-w-11">
                  {c}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            {asset && asset.units.length > 1 && (
              <ToggleGroup
                type="single"
                size="sm"
                value={unit}
                onValueChange={(v) => v && setUnit(v as MarketUnit)}
                aria-label="Unit"
              >
                {asset.units.map((u) => (
                  <ToggleGroupItem key={u} value={u} aria-label={unitLabel(u)} className="max-md:min-h-11 max-md:min-w-11">
                    {u}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            )}
          </div>
          <Tabs value={range} onValueChange={(v) => setRange(v as MarketRange)}>
            <TabsList>
              <TabsTrigger value="7d">7D</TabsTrigger>
              <TabsTrigger value="30d">30D</TabsTrigger>
              <TabsTrigger value="1y">1Y</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {query.isError && !data ? (
          <div className="h-[280px] md:h-[340px] flex flex-col items-center justify-center gap-3">
            <p className="text-muted-foreground">Could not load chart data.</p>
            <Button variant="outline" size="sm" onClick={() => query.refetch()}>
              Retry
            </Button>
          </div>
        ) : query.isLoading || !data ? (
          <Skeleton className="h-[280px] md:h-[340px] w-full" />
        ) : (
          <div className={query.isPlaceholderData ? "opacity-50 transition-smooth" : "transition-smooth"}>
            <ChartContainer config={chartConfig} className="h-[280px] md:h-[340px] w-full">
              <AreaChart data={points} margin={{ left: 8, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-price)" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="var(--color-price)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={32}
                  tickFormatter={tick}
                />
                <YAxis
                  domain={["auto", "auto"]}
                  tickLine={false}
                  axisLine={false}
                  width={56}
                  tickFormatter={(v: number) =>
                    new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v)
                  }
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      labelFormatter={(label) => {
                        try {
                          return format(parseISO(String(label)), "PP");
                        } catch {
                          return String(label);
                        }
                      }}
                      formatter={(value) => (
                        <span className="font-medium">{formatPrice(Number(value), currency)}</span>
                      )}
                    />
                  }
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="var(--color-price)"
                  strokeWidth={2}
                  fill="url(#fillPrice)"
                />
              </AreaChart>
            </ChartContainer>

            <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
              <div>
                <p className="text-muted-foreground">Low</p>
                <p className="font-semibold">{formatPrice(low, currency)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">High</p>
                <p className="font-semibold">{formatPrice(high, currency)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Change</p>
                <ChangeBadge percent={data.changePercent} />
              </div>
            </div>
            {data.missingPoints > 0 && (
              <p className="text-xs text-muted-foreground mt-2">
                {data.missingPoints} data point{data.missingPoints === 1 ? "" : "s"} unavailable
              </p>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
