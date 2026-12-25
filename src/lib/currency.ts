export type CurrencyCode = "USD" | "NGN" | "QAR" | "SAR" | "AED" | "GBP";

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  /** Exchange rate relative to 1 QAR (base seed unit) */
  fromQAR: number;
}

export const DEFAULT_CURRENCY: CurrencyCode = "USD";

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", label: "USD ($)", symbol: "$", fromQAR: 1 / 3.64 },
  NGN: { code: "NGN", label: "NGN (₦)", symbol: "₦", fromQAR: 1550 / 3.64 },
  QAR: { code: "QAR", label: "QAR", symbol: "QAR ", fromQAR: 1 },
  SAR: { code: "SAR", label: "SAR", symbol: "SAR ", fromQAR: 3.75 / 3.64 },
  AED: { code: "AED", label: "AED", symbol: "AED ", fromQAR: 3.67 / 3.64 },
  GBP: { code: "GBP", label: "GBP (£)", symbol: "£", fromQAR: 0.79 / 3.64 },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

export function convertFromQAR(amountQAR: number, code: CurrencyCode = DEFAULT_CURRENCY): number {
  const cfg = CURRENCIES[code] ?? CURRENCIES.USD;
  return amountQAR * cfg.fromQAR;
}

export function formatMoney(amountQAR: number, code: CurrencyCode = DEFAULT_CURRENCY): string {
  const cfg = CURRENCIES[code] ?? CURRENCIES.USD;
  const converted = convertFromQAR(amountQAR, code);
  const formatted = converted.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return `${cfg.symbol}${formatted}`;
}

export function formatCompactMoney(amountQAR: number, code: CurrencyCode = DEFAULT_CURRENCY): string {
  const cfg = CURRENCIES[code] ?? CURRENCIES.USD;
  const val = amountQAR * cfg.fromQAR;
  if (val >= 1_000_000) {
    return `${cfg.symbol}${(val / 1_000_000).toLocaleString("en-US", { maximumFractionDigits: 1 })}M`;
  }
  if (val >= 1_000) {
    return `${cfg.symbol}${(val / 1_000).toLocaleString("en-US", { maximumFractionDigits: 1 })}k`;
  }
  return `${cfg.symbol}${val.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}
