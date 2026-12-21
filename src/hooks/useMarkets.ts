import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchMarketAssets, fetchMarketHistory, fetchMarketPairs } from "@/lib/api";
import { geolocationService } from "@/services/geolocationService";
import type { MarketRange, MarketUnit } from "@/types/markets";

export function useUserCurrency() {
  return useQuery({
    queryKey: ["user-currency"],
    queryFn: async () => {
      const geo = await geolocationService.getUserLocation();
      const code = geo?.currency?.toUpperCase();
      return code && /^[A-Z]{3}$/.test(code) ? code : undefined;
    },
    staleTime: Infinity,
    retry: false,
  });
}

export function useMarketAssets(currency: string | undefined, enabled: boolean) {
  return useQuery({
    queryKey: ["markets", "assets", currency ?? "none"],
    queryFn: () => fetchMarketAssets(currency),
    enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function useMarketPairs() {
  return useQuery({
    queryKey: ["markets", "pairs"],
    queryFn: fetchMarketPairs,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function useMarketHistory(
  params: { asset: string; range: MarketRange; currency: string; unit: MarketUnit },
  enabled: boolean,
) {
  return useQuery({
    queryKey: ["markets", "history", params.asset, params.range, params.currency, params.unit],
    queryFn: () => fetchMarketHistory(params),
    enabled,
    staleTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
    placeholderData: keepPreviousData,
  });
}
