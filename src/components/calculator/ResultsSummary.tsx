import type { ReactNode } from "react";
import type { CalculatorResult } from "../../types/calculator";
import { formatCurrencyBRL, formatMonthsAsYears } from "../../utils/formatters";

const STATS: {
  key: keyof Pick<
    CalculatorResult,
    "initialInstallment" | "totalInterest" | "totalPaid"
  >;
  label: string;
  accent?: "teal" | "amber";
}[] = [
  { key: "initialInstallment", label: "Parcela inicial", accent: "teal" },
  { key: "totalInterest", label: "Total de juros", accent: "amber" },
  { key: "totalPaid", label: "Total pago" },
];

export function ResultsSummary({
  result,
  label,
  actions,
}: {
  result: CalculatorResult;
  label?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="grain relative border border-line bg-paper-raised p-4 text-ink sm:p-6">
      <div className="relative z-10 flex items-start justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">
          {label ?? "Resultado da simulação"}
        </p>
        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </div>

      <div className="relative z-10 mt-6 grid grid-cols-1 gap-6 min-[420px]:grid-cols-2">
        {STATS.map((stat) => (
          <div key={stat.key} className="flex min-w-0 flex-col gap-1.5">
            <span className="text-xs text-ink-soft">{stat.label}</span>
            <span
              className={`tabular truncate font-mono text-xl leading-tight sm:text-2xl ${
                stat.accent === "teal"
                  ? "text-teal"
                  : stat.accent === "amber"
                    ? "text-amber"
                    : "text-ink"
              }`}
            >
              {formatCurrencyBRL(result[stat.key])}
            </span>
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-line pt-5 text-sm text-ink-soft">
        <span className="whitespace-nowrap">Quitação prevista em</span>
        <span className="whitespace-nowrap font-mono font-semibold text-ink">
          {formatMonthsAsYears(result.payoffMonths)}
        </span>
      </div>
    </div>
  );
}
