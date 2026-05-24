"use client";

import { type ComponentProps } from "react";

interface SubmitButtonProps extends ComponentProps<"button"> {
  isLoading?: boolean;
  loadingText?: string;
}

export default function SubmitButton({
  children,
  isLoading,
  loadingText,
  disabled,
  className = "",
  ...rest
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading || disabled}
      className={`w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm px-4 py-2.5 transition-colors ${className}`}
      {...rest}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          {loadingText ?? "Yükleniyor..."}
        </>
      ) : children}
    </button>
  );
}
