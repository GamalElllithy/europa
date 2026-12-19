import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from '../i18n/ui';

type Theme = 'light' | 'dark';

type Ctx = {
  lang: Lang;
  theme: Theme;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  reduceMotion: boolean;
};

const AppCtx = createContext<Ctx | null>(null);

const read = (k: string) => {
  try { return localStorage.getItem(k); } catch { return null; }
};
const write = (k: string, v: string) => {
  try { localStorage.setItem(k, v); } catch {}
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => ((read('europa-lang') as Lang) || 'en'));
  const [theme, setTheme] = useState<Theme>(() => {
    const s = read('europa-theme') as Theme | null;
    if (s) return s;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    write('europa-lang', lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#121815' : '#F3F0E8');
    write('europa-theme', theme);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduceMotion(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      theme,
      setLang: setLangState,
      toggleLang: () => setLangState((l) => (l === 'en' ? 'ar' : 'en')),
      toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
      reduceMotion,
    }),
    [lang, theme, reduceMotion]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp outside provider');
  return c;
};
