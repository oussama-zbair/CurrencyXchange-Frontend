import { fetchLocation } from "@/lib/api";

interface GeolocationResponse {
  ip: string;
  country_code2: string;
  country_name: string;
  currency: string;
  continent_code?: string;
  time_zone?: {
    name?: string;
  };
}

class GeolocationService {
  // Backend lookup first. If it returns no country (provider down, private IP),
  // derive timezone and country from the browser. Never throws.
  async getUserLocation(): Promise<GeolocationResponse | null> {
    try {
      const data = await fetchLocation();
      if (data?.country_code2) return data;
    } catch (error) {
      console.error("Failed to fetch location from backend:", error);
    }
    return this.getBrowserLocation();
  }

  private getBrowserLocation(): GeolocationResponse | null {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const region = new Intl.Locale(navigator.language).maximize().region;
      if (!region) return null;
      return {
        ip: "",
        country_code2: region,
        country_name: "",
        currency: "",
        time_zone: timezone ? { name: timezone } : undefined,
      };
    } catch {
      return null;
    }
  }
  getRegionalCurrencies(continentCode: string): string[] {
    const regions: Record<string, string[]> = {
      AF: ["ZAR", "NGN", "EGP", "MAD"], // Africa
      EU: ["EUR", "GBP", "CHF", "NOK"], // Europe
      AS: ["JPY", "CNY", "INR", "KRW"], // Asia
      NA: ["USD", "CAD", "MXN"],        // North America
      SA: ["BRL", "ARS", "CLP"],        // South America
      OC: ["AUD", "NZD"],               // Oceania
    };

    return regions[continentCode] || [];
  }

  getCurrentTimeInUserTimezone(timezone: string): string {
    try {
      return new Date().toLocaleTimeString("en-US", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return new Date().toLocaleTimeString("en-US");
    }
  }
}

export const geolocationService = new GeolocationService();
export type { GeolocationResponse };
