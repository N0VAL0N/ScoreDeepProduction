"use client";

import { Check } from "lucide-react";
import { LANGUAGES } from "@/features/language/languages";
import { useLanguage } from "@/features/language/LanguageProvider";
import { Segmented } from "@/components/ui/Segmented";

type Props = {
  /** pill — компактный контрол для шапки, card — карточки для настроек/главной */
  variant?: "pill" | "card";
  className?: string;
};

/**
 * Переключатель языка обучения ScoreDeep.
 * Выбор сохраняется в localStorage и доступен через `useLanguage()`.
 */
export function LanguageSwitcher({ variant = "pill", className = "" }: Props) {
  const { language, setLanguage } = useLanguage();

  if (variant === "card") {
    return (
      <div className={`grid grid-cols-2 gap-3 ${className}`} role="radiogroup" aria-label="Язык обучения">
        {LANGUAGES.map((item) => {
          const active = item.code === language;

          return (
            <button
              key={item.code}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setLanguage(item.code)}
              className={`text-left bg-white border rounded-[22px] p-4 shadow-sm transition-all ${
                active
                  ? "border-[#8B77E8] ring-2 ring-[#8B77E8]/20"
                  : "border-gray-100 hover:border-[#8B77E8]/40"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-black text-gray-900 leading-none">{item.native}</span>
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    active ? "bg-[#8B77E8] text-white" : "border border-gray-200 text-transparent"
                  }`}
                >
                  <Check size={12} strokeWidth={3} />
                </span>
              </div>
              <p className="text-[11px] font-bold text-gray-700">{item.title}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{item.exam}</p>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <Segmented
      ariaLabel="Язык обучения"
      shape="pill"
      size="sm"
      options={LANGUAGES.map((item) => ({
        value: item.code,
        label: item.short,
        ariaLabel: `${item.title} · ${item.exam}`,
      }))}
      value={language}
      onChange={setLanguage}
      className={className}
    />
  );
}
