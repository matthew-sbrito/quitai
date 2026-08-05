import type { ReactNode } from "react";
import type { CalculatorResult, ComparisonRow } from "../../types/calculator";
import { buildComparisonRows } from "../../utils/compareResults";
import { formatCurrencyBRL, formatMonthsAsYears } from "../../utils/formatters";

const ROW_META: Record<
  ComparisonRow["key"],
  { format: "currency" | "months"; betterSuffix: string; worseSuffix: string }
> = {
  initialInstallment: {
    format: "currency",
    betterSuffix: "a menos",
    worseSuffix: "a mais",
  },
  totalInterest: {
    format: "currency",
    betterSuffix: "a menos",
    worseSuffix: "a mais",
  },
  totalPaid: {
    format: "currency",
    betterSuffix: "a menos",
    worseSuffix: "a mais",
  },
  payoffMonths: {
    format: "months",
    betterSuffix: "mais rápido",
    worseSuffix: "mais lento",
  },
};

function formatValue(format: "currency" | "months", value: number): string {
  return format === "currency"
    ? formatCurrencyBRL(value)
    : formatMonthsAsYears(value);
}

export function ComparisonPanel({
  resultA,
  resultB,
  actions,
}: {
  resultA: CalculatorResult;
  resultB: CalculatorResult;
  actions?: ReactNode;
}) {
  const rows = buildComparisonRows(resultA, resultB);

  return (
    <div className="border border-line bg-paper-raised p-4 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">
          Comparação entre cenários
        </p>
        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </div>

      <div className="mt-6 divide-y divide-line">
        {rows.map((row) => {
          const meta = ROW_META[row.key];
          const diffText =
            row.diff === 0
              ? "Igual"
              : `${formatValue(meta.format, Math.abs(row.diff))} ${
                  row.diff < 0 ? meta.betterSuffix : meta.worseSuffix
                }`;
          const diffClassName =
            row.diff === 0
              ? "text-ink-soft"
              : row.diff < 0
                ? "text-sage"
                : "text-amber";

          return (
            <div
              key={row.key}
              className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[1fr_repeat(3,minmax(0,1fr))] sm:items-baseline sm:gap-4"
            >
              <span className="text-sm font-semibold text-ink">
                {row.label}
              </span>
              <span className="tabular font-mono text-sm text-ink-soft">
                A: {formatValue(meta.format, row.valueA)}
              </span>
              <span className="tabular font-mono text-sm text-ink-soft">
                B: {formatValue(meta.format, row.valueB)}
              </span>
              <span
                className={`tabular font-mono text-sm font-semibold ${diffClassName}`}
              >
                Diferença: {diffText}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
