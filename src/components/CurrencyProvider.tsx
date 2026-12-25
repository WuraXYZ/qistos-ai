"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import {
  CURRENCY_LIST,
  DEFAULT_CURRENCY,
  formatCompactMoney,
  formatMoney,
  type CurrencyCode,
} from "@/lib/currency";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  fmt: (amountQAR: number) => string;
  fmtCompact: (amountQAR: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: DEFAULT_CURRENCY,
  setCurrency: () => {},
  fmt: (n) => formatMoney(n, DEFAULT_CURRENCY),
  fmtCompact: (n) => formatCompactMoney(n, DEFAULT_CURRENCY),
});

const STORAGE_KEY = "qistos_currency";
const listeners = new Set<() => void>();
let storedCurrency = DEFAULT_CURRENCY;
let hasReadStorage = false;

function isCurrencyCode(value: string | null): value is CurrencyCode {
  return CURRENCY_LIST.some((currency) => currency.code === value);
}

function getCurrencySnapshot(): CurrencyCode {
  if (!hasReadStorage && typeof window !== "undefined") {
    hasReadStorage = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isCurrencyCode(saved)) {
        storedCurrency = saved;
      }
    } catch {
      // ignore storage errors
    }
  }
  return storedCurrency;
}

function subscribeToCurrency(onChange: () => void) {
  listeners.add(onChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    storedCurrency = isCurrencyCode(event.newValue) ? event.newValue : DEFAULT_CURRENCY;
    hasReadStorage = true;
    listeners.forEach((listener) => listener());
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function setStoredCurrency(code: CurrencyCode) {
  storedCurrency = code;
  hasReadStorage = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // ignore storage errors
  }
  listeners.forEach((listener) => listener());
}

function getServerCurrencySnapshot() {
  return DEFAULT_CURRENCY;
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const currency = useSyncExternalStore(
    subscribeToCurrency,
    getCurrencySnapshot,
    getServerCurrencySnapshot
  );

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency: setStoredCurrency,
        fmt: (n) => formatMoney(n, currency),
        fmtCompact: (n) => formatCompactMoney(n, currency),
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

export function CurrencySelect({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <select
      aria-label="Select display currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
      className={`rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-600 focus:outline-none ${className}`}
    >
      {CURRENCY_LIST.map((c) => (
        <option key={c.code} value={c.code}>
          {c.label}
        </option>
      ))}
    </select>
  );
}
