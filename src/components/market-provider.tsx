import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getMarketCountryMeta, type MarketCountry, type MarketCurrency } from "@/lib/locations";

type MarketContextValue = {
  marketCountry: MarketCountry;
  marketCurrency: MarketCurrency;
  setMarketCountry: (country: MarketCountry) => void;
  setMarketCurrency: (currency: MarketCurrency) => void;
};

const STORAGE_COUNTRY_KEY = "hadjer-mall-market-country";
const STORAGE_CURRENCY_KEY = "hadjer-mall-market-currency";

const MarketContext = createContext<MarketContextValue | null>(null);

export function MarketProvider({ children }: { children: ReactNode }) {
  const [marketCountry, setCountryState] = useState<MarketCountry>("DZ");
  const [marketCurrency, setCurrencyState] = useState<MarketCurrency>("DZD");

  useEffect(() => {
    try {
      const savedCountry = window.localStorage.getItem(STORAGE_COUNTRY_KEY);
      const savedCurrency = window.localStorage.getItem(STORAGE_CURRENCY_KEY);
      if (savedCountry && ["DZ", "TR", "FR", "TN"].includes(savedCountry)) {
        const meta = getMarketCountryMeta(savedCountry);
        setCountryState(meta.code);
        if (savedCurrency && meta.currencies.includes(savedCurrency as MarketCurrency)) {
          setCurrencyState(savedCurrency as MarketCurrency);
        } else {
          setCurrencyState(meta.defaultCurrency);
        }
      }
    } catch {
      // Ignore storage access errors in restricted frames.
    }
  }, []);

  const setMarketCountry = useCallback((country: MarketCountry) => {
    const meta = getMarketCountryMeta(country);
    setCountryState(meta.code);
    setCurrencyState(meta.defaultCurrency);
    try {
      window.localStorage.setItem(STORAGE_COUNTRY_KEY, meta.code);
      window.localStorage.setItem(STORAGE_CURRENCY_KEY, meta.defaultCurrency);
      window.sessionStorage.setItem("hadjer-mall-selected-country", meta.code);
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  const setMarketCurrency = useCallback(
    (currency: MarketCurrency) => {
      const meta = getMarketCountryMeta(marketCountry);
      if (!meta.currencies.includes(currency)) return;
      setCurrencyState(currency);
      try {
        window.localStorage.setItem(STORAGE_CURRENCY_KEY, currency);
      } catch {
        // Ignore storage access errors.
      }
    },
    [marketCountry],
  );

  const value = useMemo(
    () => ({ marketCountry, marketCurrency, setMarketCountry, setMarketCurrency }),
    [marketCountry, marketCurrency, setMarketCountry, setMarketCurrency],
  );

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket(): MarketContextValue {
  const context = useContext(MarketContext);
  if (context) return context;
  return {
    marketCountry: "DZ",
    marketCurrency: "DZD",
    setMarketCountry: () => {},
    setMarketCurrency: () => {},
  };
}
