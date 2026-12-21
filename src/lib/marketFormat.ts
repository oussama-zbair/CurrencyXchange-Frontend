import type { MarketUnit } from "@/types/markets";

export function formatPrice(value: number | null | undefined, currency: string): string {
  if (value == null || !Number.isFinite(value)) return "n/a";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${value.toFixed(2)} ${currency}`;
  }
}

export function formatRate(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return "n/a";
  return value >= 100 ? value.toFixed(2) : value.toFixed(4);
}

export type ChangeDirection = "up" | "down" | "flat" | "none";

export function formatChange(percent: number | null | undefined): {
  text: string;
  direction: ChangeDirection;
} {
  if (percent == null || !Number.isFinite(percent)) return { text: "n/a", direction: "none" };
  if (percent > 0) return { text: `+${percent.toFixed(2)}%`, direction: "up" };
  if (percent < 0) return { text: `${percent.toFixed(2)}%`, direction: "down" };
  return { text: "0.00%", direction: "flat" };
}

export function unitLabel(unit: MarketUnit): string {
  switch (unit) {
    case "oz":
      return "per troy ounce";
    case "g":
      return "per gram";
    default:
      return "per coin";
  }
}
