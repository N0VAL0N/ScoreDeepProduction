import type { HTMLAttributes } from "react";

type Padding = "none" | "sm" | "md" | "lg";
type Radius = "md" | "lg" | "xl";

const paddings: Record<Padding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

const radii: Record<Radius, string> = {
  md: "rounded-2xl",
  lg: "rounded-[24px]",
  xl: "rounded-[32px]",
};

type Props = HTMLAttributes<HTMLDivElement> & {
  padding?: Padding;
  radius?: Radius;
};

/**
 * Базовая карточка ScoreDeep: белый фон, тонкая рамка, мягкая тень.
 * Используется вместо разрозненных `bg-white p-5 rounded-… border … shadow-sm`.
 */
export function Card({ padding = "md", radius = "lg", className = "", ...props }: Props) {
  return (
    <div
      className={`bg-white border border-gray-100 shadow-sm ${paddings[padding]} ${radii[radius]} ${className}`}
      {...props}
    />
  );
}
