"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { A11Y_DEFAULTS, A11Y_FONTS, A11Y_SCHEMES, A11Y_SPACINGS, A11Y_STORAGE_KEY, a11yAttributes, type A11ySettings } from "./a11y-config";

interface A11yValue {
  settings: A11ySettings;
  update: (patch: Partial<A11ySettings>) => void;
  /** Кнопка в шапке: включает режим, а если он уже включён — разворачивает/сворачивает панель. */
  toggle: () => void;
  /** «Обычная версия сайта»: выключает режим и сбрасывает настройки. */
  reset: () => void;
}

const A11yContext = createContext<A11yValue | null>(null);

function readStored(): A11ySettings {
  try {
    const raw = JSON.parse(window.localStorage.getItem(A11Y_STORAGE_KEY) ?? "null");
    if (!raw || typeof raw !== "object") return A11Y_DEFAULTS;
    return {
      on: raw.on === true,
      open: raw.open !== false,
      font: A11Y_FONTS.includes(raw.font) ? raw.font : A11Y_DEFAULTS.font,
      scheme: A11Y_SCHEMES.includes(raw.scheme) ? raw.scheme : A11Y_DEFAULTS.scheme,
      images: raw.images !== false,
      spacing: A11Y_SPACINGS.includes(raw.spacing) ? raw.spacing : A11Y_DEFAULTS.spacing,
    };
  } catch {
    return A11Y_DEFAULTS;
  }
}

export function A11yProvider({ children }: { children: React.ReactNode }) {
  // Первый рендер всегда «по умолчанию» (как в статическом HTML) — без ошибок гидратации.
  // Внешний вид уже применён скриптом в <head> через атрибуты <html>.
  const [settings, setSettings] = useState<A11ySettings>(A11Y_DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSettings(readStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    for (const [name, value] of Object.entries(a11yAttributes(settings))) {
      if (value === null) root.removeAttribute(name);
      else root.setAttribute(name, value);
    }
    try {
      if (settings.on) window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
      else window.localStorage.removeItem(A11Y_STORAGE_KEY);
    } catch {
      /* приватный режим — настройки просто не запомнятся */
    }
  }, [settings, ready]);

  const update = useCallback((patch: Partial<A11ySettings>) => setSettings((s) => ({ ...s, ...patch })), []);
  const toggle = useCallback(() => setSettings((s) => (s.on ? { ...s, open: !s.open } : { ...A11Y_DEFAULTS, on: true, open: true })), []);
  const reset = useCallback(() => setSettings(A11Y_DEFAULTS), []);

  const value = useMemo(() => ({ settings, update, toggle, reset }), [settings, update, toggle, reset]);
  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y(): A11yValue {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error("useA11y must be used inside A11yProvider");
  return ctx;
}
