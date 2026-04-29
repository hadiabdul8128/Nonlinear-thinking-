import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center rounded-none px-5 py-3 text-sm font-semibold tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-[#ff3b30] text-black hover:bg-[#ff5c52] focus-visible:outline-[#ff3b30]",
  ghost:
    "border border-[#ff3b30]/70 bg-transparent text-[#fafafa] hover:border-[#ff3b30] hover:bg-[#ff3b30]/5 focus-visible:outline-[#ff3b30]",
} as const;

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: keyof typeof variants;
  className?: string;
};

export function LinkButton({
  variant = "primary",
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <Link
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
