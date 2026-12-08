type Props = {
  /** 0–100 */
  value: number;
  tone?: "brand" | "success";
  size?: "sm" | "md";
  className?: string;
};

export function ProgressBar({ value, tone = "brand", size = "md", className = "" }: Props) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div
      className={`w-full bg-gray-100 rounded-full overflow-hidden ${size === "sm" ? "h-1.5" : "h-2"} ${className}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${
          tone === "success" ? "bg-green-500" : "bg-[#8B77E8]"
        }`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
