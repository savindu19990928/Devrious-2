import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Currency } from '../types/content';
import { DEFAULT_LKR_PER_USD, FRANKFURTER_USD_LKR_URL } from '../utils/currency';

const RATE_STORAGE_KEY = 'devrious_usd_lkr_rate';
const RATE_TTL_MS = 30 * 60 * 1000;

interface CachedRate {
  rate: number;
  date: string | null;
  fetchedAt: number;
}

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  lkrPerUsd: number;
  rateDate: string | null;
  isLiveRate: boolean;
}

interface InternalCurrencyContextValue extends CurrencyContextValue {
  ensureLiveRate: () => void;
}

const CurrencyContext = createContext<InternalCurrencyContextValue | null>(null);

function parseCachedRate(raw: string | null): { rate: number; date: string | null; isLive: boolean } | null {
  if (!raw) return null;
  const parsed = JSON.parse(raw) as Partial<CachedRate>;
  const isFresh =
    typeof parsed.fetchedAt === 'number' &&
    Date.now() - parsed.fetchedAt < RATE_TTL_MS &&
    typeof parsed.rate === 'number' &&
    Number.isFinite(parsed.rate) &&
    parsed.rate > 0;
  if (isFresh && parsed.rate) {
    return {
      rate: parsed.rate,
      date: typeof parsed.date === 'string' ? parsed.date : null,
      isLive: true
    };
  }
  return null;
}

function readCachedRate(): { rate: number; date: string | null; isLive: boolean } {
  for (const storageKind of ['localStorage', 'sessionStorage'] as const) {
    try {
      const hit = parseCachedRate(window[storageKind].getItem(RATE_STORAGE_KEY));
      if (hit) return hit;
    } catch {
      // Ignore storage access errors and continue to next store or default.
    }
  }
  return { rate: DEFAULT_LKR_PER_USD, date: null, isLive: false };
}

function writeCachedRate(payload: CachedRate): void {
  const serialized = JSON.stringify(payload);
  try {
    window.localStorage.setItem(RATE_STORAGE_KEY, serialized);
    return;
  } catch {
    // Fall back to sessionStorage when localStorage is unavailable.
  }
  try {
    window.sessionStorage.setItem(RATE_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota / privacy mode errors.
  }
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('LKR');
  const [rateInfo, setRateInfo] = useState<{ rate: number; date: string | null; isLive: boolean }>(() =>
    typeof window !== 'undefined'
      ? readCachedRate()
      : { rate: DEFAULT_LKR_PER_USD, date: null, isLive: false }
  );

  const isLiveRef = useRef(rateInfo.isLive);
  const inFlightRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const ensureLiveRate = useCallback(() => {
    if (isLiveRef.current || inFlightRef.current || typeof window === 'undefined') return;
    inFlightRef.current = true;
    const controller = new AbortController();
    abortRef.current = controller;

    fetch(FRANKFURTER_USD_LKR_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ rate?: unknown; date?: unknown }>;
      })
      .then((data) => {
        if (typeof data?.rate === 'number' && Number.isFinite(data.rate) && data.rate > 0) {
          const date = typeof data.date === 'string' ? data.date : null;
          isLiveRef.current = true;
          setRateInfo({ rate: data.rate, date, isLive: true });
          writeCachedRate({ rate: data.rate, date, fetchedAt: Date.now() });
        }
      })
      .catch(() => {
        // Retain fallback rate silently on network failure or abort.
      })
      .finally(() => {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        inFlightRef.current = false;
      });
  }, []);

  const value = useMemo<InternalCurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      lkrPerUsd: rateInfo.rate,
      rateDate: rateInfo.date,
      isLiveRate: rateInfo.isLive,
      ensureLiveRate
    }),
    [currency, rateInfo, ensureLiveRate]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  useEffect(() => {
    ctx.ensureLiveRate();
  }, [ctx]);
  return ctx;
}
