"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "motion/react";

export const ACCENTS = ["amber", "violet", "emerald", "sky"] as const;
export type Accent = (typeof ACCENTS)[number];

export const ACCENT_STORAGE_KEY = "portfolio-accent";
export const DEFAULT_ACCENT: Accent = "amber";

const accentListeners = new Set<() => void>();

export function isValidAccent(value: string | null | undefined): value is Accent {
  return ACCENTS.includes(value as Accent);
}

function readAccentSnapshot(): Accent {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.accent;
    if (isValidAccent(attr)) return attr;
  }
  if (typeof window !== "undefined") {
    try {
      const stored = window.localStorage.getItem(ACCENT_STORAGE_KEY);
      if (isValidAccent(stored)) return stored;
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }
  return DEFAULT_ACCENT;
}

function getServerAccentSnapshot(): Accent {
  return DEFAULT_ACCENT;
}

function subscribeToAccent(listener: () => void): () => void {
  accentListeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === ACCENT_STORAGE_KEY) {
      const next = isValidAccent(event.newValue)
        ? event.newValue
        : DEFAULT_ACCENT;
      document.documentElement.dataset.accent = next;
      listener();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }

  return () => {
    accentListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

interface AccentContextValue {
  accent: Accent;
  setAccent: (accent: Accent) => void;
}

const AccentContext = createContext<AccentContextValue | null>(null);

function AccentProvider({ children }: { children: ReactNode }) {
  const accent = useSyncExternalStore(
    subscribeToAccent,
    readAccentSnapshot,
    getServerAccentSnapshot
  );

  const setAccent = useCallback((next: Accent) => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.accent = next;
    }
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(ACCENT_STORAGE_KEY, next);
      } catch {
        // Ignore storage write failures
      }
    }
    accentListeners.forEach((listener) => listener());
  }, []);

  return (
    <AccentContext.Provider value={{ accent, setAccent }}>
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent(): AccentContextValue {
  const ctx = useContext(AccentContext);
  if (!ctx) {
    throw new Error("useAccent must be used inside ThemeProvider");
  }
  return ctx;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <AccentProvider>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </AccentProvider>
    </NextThemesProvider>
  );
}
