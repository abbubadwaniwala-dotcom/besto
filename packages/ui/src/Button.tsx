import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const variants =
    variant === "primary"
      ? "bg-violet-600 hover:bg-violet-500 text-white"
      : "bg-slate-800 hover:bg-slate-700 text-slate-100";
  return (
    <button
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${variants} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
