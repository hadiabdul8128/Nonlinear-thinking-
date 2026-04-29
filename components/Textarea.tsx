"use client";

import type { TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", ...rest }: Props) {
  return (
    <textarea
      className={`min-h-[160px] w-full resize-y border border-zinc-800 bg-black/60 px-4 py-3 text-sm text-zinc-100 caret-[#ff3b30] outline-none ring-0 transition placeholder:text-zinc-600 focus:border-[#ff3b30]/80 ${className}`}
      {...rest}
    />
  );
}
