"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  getLanguageMeta,
  isLanguageCode,
  type LanguageCode,
  type LanguageMeta,
} from "./languages";

type LanguageContextValue = {
  /** Выбранный язык обучения */
  language: LanguageCode;
  /** Метаданные языка (название, экзамен, уровень) */
  meta: LanguageMeta;
  /** Сменить язык обучения (сохраняется в localStorage) */
  setLanguage: (code: LanguageCode) => void;
  /** Переключить на другой язык из списка */
  toggleLanguage: () => void;
  /** false до первого чтения localStorage — защита от «мигания» SSR */
  ready: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/* ------------------------------------------------------------------ */
/* Внешнее хранилище: localStorage как источник истины (без setState  */
/* в эффектах — иначе React 19 ругается на каскадные рендеры).        */
/* ------------------------------------------------------------------ */

const listeners = new Set<() => void>();

function readLanguageSnapshot(): LanguageCode {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguageCode(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function subscribeToLanguage(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) onChange();
  };
  listeners.add(onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function writeLanguage(code: LanguageCode) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    /* приватный режим — просто применяем в памяти */
  }
  listeners.forEach((listener) => listener());
}

const noopSubscribe = () => () => {};
const getClientReady = () => true;
const getServerReady = () => false;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribeToLanguage, readLanguageSnapshot, () => DEFAULT_LANGUAGE);
  const ready = useSyncExternalStore(noopSubscribe, getClientReady, getServerReady);

  // CSS-хук для точечной стилизации под язык: html[data-language="zh"]
  useEffect(() => {
    document.documentElement.setAttribute("data-language", language);
  }, [language]);

  const setLanguage = useCallback((code: LanguageCode) => writeLanguage(code), []);
  const toggleLanguage = useCallback(
    () => writeLanguage(readLanguageSnapshot() === "zh" ? "en" : "zh"),
    [],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      meta: getLanguageMeta(language),
      setLanguage,
      toggleLanguage,
      ready,
    }),
    [language, setLanguage, toggleLanguage, ready],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within <LanguageProvider>");
  return ctx;
}
