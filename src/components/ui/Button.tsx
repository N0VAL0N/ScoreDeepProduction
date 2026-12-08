import { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
  children: ReactNode;
};

export function Button({ variant = "primary", className = "", children, ...props }: Props) {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-[12px] px-6 py-3 transition-all duration-200 min-h-[48px]";
  
  const variants = {
    primary: "bg-brand-pink text-white shadow-[0_8px_20px_rgba(192,6,124,0.28)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(192,6,124,0.35)]",
    outline: "bg-white text-brand-violet border border-brand-violet hover:bg-brand-violet hover:text-white",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}