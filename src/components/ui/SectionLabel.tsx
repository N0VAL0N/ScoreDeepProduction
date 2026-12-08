import type { ReactNode } from "react";

/** Микро-лейбл ScoreDeep: 10px, uppercase, tracking-widest */
export function SectionLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[10px] font-bold uppercase tracking-widest text-gray-400 ${className}`}>{children}</p>
  );
}
