/**
 * Каталог языков обучения ScoreDeep.
 *
 * Ключевая точка интеграции китайского блока: всё, что зависит от языка
 * (заголовки, уроки, навыки, лексика), берётся из `curriculum.ts` по коду языка.
 */

export type LanguageCode = "zh" | "en";

export type LanguageMeta = {
  code: LanguageCode;
  /** Самоназвание языка (для карточки) */
  native: string;
  /** Короткая метка для компактного переключателя */
  short: string;
  /** Название по-русски */
  title: string;
  /** Экзамен / уровень, который ведёт трек */
  exam: string;
  /** Одна строка-описание под названием */
  tagline: string;
  /** Текущий уровень пользователя (пока статичен, позже — из БД) */
  level: string;
};

export const LANGUAGES: LanguageMeta[] = [
  {
    code: "zh",
    native: "中文",
    short: "中",
    title: "Китайский",
    exam: "HSK 1–6",
    tagline: "4 314 слова · 161 правило · 200 уроков",
    level: "HSK 1",
  },
  {
    code: "en",
    native: "English",
    short: "EN",
    title: "Английский",
    exam: "IELTS Academic",
    tagline: "Writing · Reading · Listening · Speaking",
    level: "B2",
  },
];

/** Язык по умолчанию — английский, чтобы текущий опыт не менялся для старых пользователей */
export const DEFAULT_LANGUAGE: LanguageCode = "en";

export const LANGUAGE_STORAGE_KEY = "scoredeep_language";

export function isLanguageCode(value: unknown): value is LanguageCode {
  return value === "zh" || value === "en";
}

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return LANGUAGES.find((item) => item.code === code) ?? LANGUAGES[LANGUAGES.length - 1];
}

/** Безопасное чтение сохранённого выбора (SSR / приватный режим) */
export function readStoredLanguage(): LanguageCode {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguageCode(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}
