import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  label: string;
  suffix?: string;
  error?: string;
  hint?: ReactNode;
}

export function Input({ label, suffix, error, hint, id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft"
      >
        {label}
      </label>
      <div
        className={`flex items-center border bg-paper focus-within:border-teal ${
          error ? "border-amber" : "border-line"
        }`}
      >
        <input
          id={inputId}
          className="w-full bg-transparent px-3.5 py-2.5 font-mono text-base text-ink outline-none placeholder:text-ink-soft/50"
          {...props}
        />
        {suffix && (
          <span className="pr-3.5 font-mono text-sm text-ink-soft whitespace-nowrap">
            {suffix}
          </span>
        )}
      </div>
      {error ? (
        <span className="text-xs text-amber">{error}</span>
      ) : hint ? (
        <span className="text-xs text-ink-soft">{hint}</span>
      ) : null}
    </div>
  );
}
