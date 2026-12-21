export type MarketUnit = "oz" | "g" | "btc";
export type MarketRange = "7d" | "30d" | "1y";

export interface MarketQuote {
  currency: string;
  unit: MarketUnit;
  price: number | null;
  previousPrice: number | null;
  changePercent: number | null;
}

export interface MarketAsset {
  id: string;
  name: string;
  symbol: string;
  units: MarketUnit[];
  quotes: MarketQuote[];
}

export interface MarketAssetsResponse {
  asOf: string;
  previousDate: string | null;
  currencies: string[];
  assets: MarketAsset[];
}

export interface MarketPair {
  base: string;
  quote: string;
  rate: number;
  previousRate: number | null;
  changePercent: number | null;
}

export interface MarketPairsResponse {
  asOf: string;
  previousDate: string | null;
  pairs: MarketPair[];
}

export interface MarketHistoryPoint {
  date: string;
  price: number;
}

export interface MarketHistoryResponse {
  asset: string;
  range: MarketRange;
  currency: string;
  unit: MarketUnit;
  interval: "day" | "week";
  points: MarketHistoryPoint[];
  changePercent: number | null;
  missingPoints: number;
}
