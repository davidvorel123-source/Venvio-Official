"use client";
import { useSyncExternalStore } from "react";

export type Lang = "cs" | "en";
export type Currency = "czk" | "eur" | "usd";
export type Theme = "dark" | "light";

type State = {
  lang: Lang;
  currency: Currency;
  theme: Theme;
  /** What the visitor picked in services, pricing or the calculator. */
  inquiry: { service: string; choice: string };
};

/** The server always renders this state, so hydration never mismatches. */
const initial: State = {
  lang: "cs",
  currency: "czk",
  theme: "dark",
  inquiry: { service: "", choice: "" },
};

/** Same localStorage keys as the previous version of the site. */
const KEYS = { lang: "venvioLang", currency: "venvioCurr", theme: "theme" } as const;
const ALLOWED = {
  lang: ["cs", "en"],
  currency: ["czk", "eur", "usd"],
  theme: ["dark", "light"],
} as const;

let state = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  loaded = true;
  const next: Record<string, unknown> = { ...initial };
  for (const key of ["lang", "currency", "theme"] as const) {
    try {
      const saved = localStorage.getItem(KEYS[key]);
      if (saved && (ALLOWED[key] as readonly string[]).includes(saved)) next[key] = saved;
    } catch {
      // Storage can be blocked. The defaults are fine then.
    }
  }
  state = next as State;
}

export function setState(patch: Partial<State>) {
  if (!loaded) load();
  state = { ...state, ...patch };
  for (const key of ["lang", "currency", "theme"] as const) {
    if (!patch[key]) continue;
    try {
      localStorage.setItem(KEYS[key], state[key]);
    } catch {
      // The choice still applies to this visit.
    }
  }
  if (patch.theme) document.documentElement.dataset.theme = patch.theme;
  if (patch.lang) document.documentElement.lang = patch.lang;
  listeners.forEach((notify) => notify());
}

export function useStore(): State {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => {
      if (!loaded) load();
      return state;
    },
    () => initial,
  );
}
