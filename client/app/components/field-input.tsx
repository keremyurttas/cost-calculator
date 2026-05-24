"use client";

import { type ComponentProps } from "react";
import * as Label from "@radix-ui/react-label";

interface FieldInputProps extends ComponentProps<"input"> {
  label: string;
}

export default function FieldInput({ label, id, ...rest }: FieldInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      <Label.Root
        htmlFor={inputId}
        className="text-sm font-medium text-zinc-700 dark:text-zinc-300 select-none"
      >
        {label}
      </Label.Root>
      <input
        id={inputId}
        className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
        {...rest}
      />
    </div>
  );
}
