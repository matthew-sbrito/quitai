import type { CalculatorResult, ComparisonRow } from "../types/calculator";

const ROWS: { key: ComparisonRow["key"]; label: string }[] = [
  { key: "initialInstallment", label: "Parcela inicial" },
  { key: "totalInterest", label: "Total de juros" },
  { key: "totalPaid", label: "Total pago" },
  { key: "payoffMonths", label: "Prazo de quitação" },
];

export function buildComparisonRows(
  resultA: CalculatorResult,
  resultB: CalculatorResult,
): ComparisonRow[] {
  return ROWS.map(({ key, label }) => ({
    key,
    label,
    valueA: resultA[key],
    valueB: resultB[key],
    diff: resultB[key] - resultA[key],
  }));
}
