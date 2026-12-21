import type {
  MarketAssetsResponse,
  MarketHistoryResponse,
  MarketPairsResponse,
  MarketRange,
  MarketUnit,
} from "@/types/markets";
import { API_BASE_URL as BASE_URL } from "./config";

export async function fetchCountries() {
  const res = await fetch(`${BASE_URL}/api/countries`);
  if (!res.ok) throw new Error("Failed to fetch countries");
  return res.json();
}

export async function fetchLocation() {
  const res = await fetch(`${BASE_URL}/api/location`);
  if (!res.ok) throw new Error("Failed to fetch location");
  return res.json();
}

export async function fetchCurrencyRates(baseCurrency: string) {
  const res = await fetch(`${BASE_URL}/api/currency/rates?baseCurrency=${baseCurrency}`);
  if (!res.ok) throw new Error("Failed to fetch exchange rates");
  return res.json();
}
export async function fetchMarketAssets(currency?: string): Promise<MarketAssetsResponse> {
  const params = new URLSearchParams();
  if (currency) params.set("currency", currency);
  const qs = params.toString();
  const res = await fetch(`${BASE_URL}/api/markets/assets${qs ? `?${qs}` : ""}`);
  if (!res.ok) throw new Error("Failed to fetch market assets");
  return res.json();
}

export async function fetchMarketPairs(): Promise<MarketPairsResponse> {
  const res = await fetch(`${BASE_URL}/api/markets/pairs`);
  if (!res.ok) throw new Error("Failed to fetch market pairs");
  return res.json();
}

export async function fetchMarketHistory(p: {
  asset: string;
  range: MarketRange;
  currency: string;
  unit: MarketUnit;
}): Promise<MarketHistoryResponse> {
  const params = new URLSearchParams({
    asset: p.asset,
    range: p.range,
    currency: p.currency,
    unit: p.unit,
  });
  const res = await fetch(`${BASE_URL}/api/markets/history?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch market history");
  return res.json();
}
