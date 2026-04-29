"use client";

import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "danger";
};

export function Button({
  variant = "primary",
  className = "",
  disabled,
  ...rest
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-none px-5 py-3 text-sm font-semibold tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40";

  const styles =
    variant === "primary"
      ? "bg-[#ff3b30] text-black hover:bg-[#ff5c52] focus-visible:outline-[#ff3b30]"
      : variant === "danger"
        ? "border border-red-500/70 text-red-200 hover:bg-red-500/10 focus-visible:outline-red-400"
        : "border border-[#ff3b30]/70 bg-transparent text-[#fafafa] hover:border-[#ff3b30] hover:bg-[#ff3b30]/5 focus-visible:outline-[#ff3b30]";

  return (
    <button
      type="button"
      className={`${base} ${styles} ${className}`}
      disabled={disabled}
      {...rest}
    />
  );
}
