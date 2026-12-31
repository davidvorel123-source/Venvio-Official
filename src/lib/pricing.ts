import type { Currency, Lang } from "./store";

const RATE = { czk: 1, eur: 25, usd: 23 } as const;

/** Packages have rounded prices in each currency instead of a converted one. */
export const PACKAGE_PRICES = {
  start: { czk: 9900, eur: 390, usd: 440 },
  standard: { czk: 19900, eur: 790, usd: 890 },
  premium: { czk: 29900, eur: 1190, usd: 1290 },
} as const;
export type PackageId = keyof typeof PACKAGE_PRICES;

export const ADDONS = {
  cms: { price: 15000, days: 3 },
  chat: { price: 8000, days: 2 },
  eshop: { price: 25000, days: 7 },
} as const;
export type AddonId = keyof typeof ADDONS;

const NBSP = "\u00a0";

export function format(amount: number, currency: Currency, lang: Lang) {
  // Grouping is done by hand because Node and browsers can disagree on it.
  const n = String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : NBSP);
  if (currency === "usd") return `$${n}`;
  if (currency === "eur") return lang === "en" ? `€${n}` : `${n}${NBSP}€`;
  return `${n}${NBSP}${lang === "en" ? "CZK" : "Kč"}`;
}

export function convert(czk: number, currency: Currency) {
  return Math.round(czk / RATE[currency]);
}

export function estimate(pages: number, addons: AddonId[]) {
  let price = 9900;
  let days = 7;
  if (pages > 5) {
    price = 29900 + (pages - 5) * 2000;
    days = 14 + (pages - 5) * 2;
  } else if (pages > 1) {
    price = 19900;
    days = 14;
  }
  for (const id of addons) {
    price += ADDONS[id].price;
    days += ADDONS[id].days;
  }
  return { price, days };
}

export function formatDuration(days: number, lang: Lang) {
  if (days <= 7) return lang === "en" ? "within 7 days" : "do 7 dnů";
  const weeks = Math.ceil(days / 7);
  if (weeks <= 4) return lang === "en" ? `${weeks - 1}–${weeks} weeks` : `${weeks - 1}–${weeks} týdny`;
  return lang === "en" ? `${weeks} weeks` : `${weeks} týdnů`;
}
