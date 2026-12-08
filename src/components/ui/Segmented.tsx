"use client";

import type { ReactNode } from "react";

export type SegmentedOption<T extends string> = {
  value: T;
  label: ReactNode;
  ariaLabel?: string;
};

type Props<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Равные доли на всю ширину контейнера */
  stretch?: boolean;
  /** pill — компактный переключатель, tile — табы */
  shape?: "pill" | "tile";
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
};

/**
 * Единый сегментированный контрол ScoreDeep.
 * Заменяет самописные табы в «Библиотеке» и используется в переключателе языков.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  stretch = false,
  shape = "tile",
  size = "md",
  className = "",
  ariaLabel,
}: Props<T>) {
  const radius = shape === "pill" ? "rounded-full" : "rounded-xl";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex ${shape === "pill" ? "gap-0.5 p-1" : "gap-1 p-1"} ${
        shape === "pill" ? "rounded-full" : "rounded-2xl"
      } bg-white border border-gray-100 shadow-sm ${className}`}
    >
      {options.map((option) => {
        const active = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={option.ariaLabel}
            onClick={() => onChange(option.value)}
            className={`${stretch ? "flex-1" : ""} ${radius} transition-colors ${
              size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-4 py-2.5 text-xs"
            } font-bold whitespace-nowrap ${
              active
                ? "bg-[#8B77E8] text-white shadow-md shadow-[#8B77E8]/30"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
