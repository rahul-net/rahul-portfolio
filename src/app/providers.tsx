import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale, QualityTier, ResolvedQuality } from '../types';
import { dictionaries } from '../i18n';
import type { Dictionary } from '../i18n/en';
import { initialAutoQuality, resolveQuality } from '../lib/quality';
import { prefersReducedMotion, supportsWebGL2 } from '../lib/capabilities';
import { motionAllowed, type MotionPreference } from '../animation/motionPolicy';

interface AppState {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dictionary;
  qualityChoice: QualityTier;
  setQualityChoice: (q: QualityTier) => void;
  resolvedQuality: ResolvedQuality;
  setAutoQuality: (q: ResolvedQuality) => void;
  motionPref: MotionPreference;
  toggleMotion: () => void;
  motionOn: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  webglOk: boolean;
}

const Ctx = createContext<AppState | null>(null);

function stored<T extends string>(key: string, fallback: T): T {
  try {
    return (localStorage.getItem(key) as T | null) ?? fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => stored('rp-locale', 'en'));
  const [qualityChoice, setQualityChoiceState] = useState<QualityTier>(() =>
    stored('rp-quality', 'auto'),
  );
  const [motionPref, setMotionPref] = useState<MotionPreference>(() =>
    stored('rp-motion', 'system'),
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() => stored('rp-theme', 'dark'));
  const [autoQuality, setAutoQuality] = useState<ResolvedQuality>(() =>
    initialAutoQuality({
      width: window.innerWidth,
      hardwareConcurrency: navigator.hardwareConcurrency ?? 4,
      deviceMemory: (navigator as { deviceMemory?: number }).deviceMemory,
    }),
  );
  const [webglOk] = useState<boolean>(() => supportsWebGL2());
  const osReduced = useMemo(() => prefersReducedMotion(), []);
  const motionOn = motionAllowed(motionPref, osReduced) && theme === 'dark';
  const resolvedQuality = webglOk
    ? resolveQuality(qualityChoice, autoQuality, motionOn)
    : 'static';

  useEffect(() => {
    document.documentElement.lang = locale === 'bn' ? 'bn' : 'en';
    try {
      localStorage.setItem('rp-locale', locale);
    } catch { /* private mode */ }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion = motionOn ? 'on' : 'off';
    try {
      localStorage.setItem('rp-theme', theme);
      localStorage.setItem('rp-quality', qualityChoice);
      localStorage.setItem('rp-motion', motionPref);
    } catch { /* private mode */ }
  }, [theme, motionOn, qualityChoice, motionPref]);

  const value: AppState = {
    locale,
    setLocale: setLocaleState,
    t: dictionaries[locale],
    qualityChoice,
    setQualityChoice: setQualityChoiceState,
    resolvedQuality,
    setAutoQuality,
    motionPref,
    toggleMotion: () => setMotionPref(motionOn ? 'off' : 'on'),
    motionOn,
    theme,
    toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    webglOk,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
