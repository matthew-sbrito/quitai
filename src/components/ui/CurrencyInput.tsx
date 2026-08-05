import type { ReactNode } from "react";
import { useCurrencyInput } from "../../hooks/useCurrencyInput";

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
  hint?: ReactNode;
  id?: string;
}

export function CurrencyInput({ label, value, onChange, error, hint, id }: CurrencyInputProps) {
  const { displayValue, handleChange } = useCurrencyInput(value, onChange);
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
        <span className="pl-3.5 font-mono text-sm text-ink-soft">R$</span>
        <input
          id={inputId}
          inputMode="numeric"
          placeholder="0,00"
          value={displayValue.replace(/^R\$\s?/, "")}
          onChange={handleChange}
          className="w-full bg-transparent px-2 py-2.5 font-mono text-base text-ink outline-none placeholder:text-ink-soft/50"
        />
      </div>
      {error ? (
        <span className="text-xs text-amber">{error}</span>
      ) : hint ? (
        <span className="text-xs text-ink-soft">{hint}</span>
      ) : null}
    </div>
  );
}
