import type { ReactNode } from "react";

type PillTone = "muted" | "brand" | "pink";

const tones: Record<PillTone, string> = {
  muted: "bg-gray-100 text-gray-500",
  brand: "bg-[#8B77E8]/10 text-[#8B77E8]",
  pink: "bg-[#DC2A95]/10 text-[#DC2A95]",
};

export function Pill({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: PillTone;
  className?: string;
}) {
  return (
    <span
      className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
