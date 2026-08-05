import { forwardRef } from "react";
import type {
  AmortizationSystem,
  CalculatorResult,
  ComparisonRow,
  ExtraPayment,
} from "../../types/calculator";
import { buildComparisonRows } from "../../utils/compareResults";
import { formatCurrencyBRL, formatMonthsAsYears } from "../../utils/formatters";

export interface ResultExportScenario {
  label?: string;
  propertyValue: number;
  downPayment: number;
  annualInterestRatePercent: number;
  termMonths: number;
  system: AmortizationSystem;
  extraPayments: ExtraPayment[];
  result: CalculatorResult;
}

const SYSTEM_LABELS: Record<AmortizationSystem, string> = {
  SAC: "SAC",
  PRICE: "Price",
};

const DIFF_ROW_META: Record<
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

function formatDiffValue(format: "currency" | "months", value: number): string {
  return format === "currency"
    ? formatCurrencyBRL(value)
    : formatMonthsAsYears(value);
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <img src="/favicon.svg" className="h-9 w-9" alt="" />
      <span className="font-display text-2xl text-cream">Quitaí</span>
    </div>
  );
}

function ScenarioBlock({ scenario }: { scenario: ResultExportScenario }) {
  const {
    propertyValue,
    downPayment,
    annualInterestRatePercent,
    termMonths,
    system,
    result,
  } = scenario;
  const enabledExtras = scenario.extraPayments.filter(
    (payment) => payment.enabled,
  );
  const enabledExtrasTotal = enabledExtras.reduce(
    (sum, payment) => sum + payment.amount,
    0,
  );

  return (
    <div className="flex flex-col gap-6">
      {scenario.label && (
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-cream/50">
          {scenario.label}
        </p>
      )}

      <div className="flex flex-col gap-2 border-b border-cream/10 pb-6 text-sm">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-cream/50">Valor do imóvel</span>
          <span className="tabular font-mono text-cream">
            {formatCurrencyBRL(propertyValue)}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-cream/50">Entrada</span>
          <span className="tabular font-mono text-cream">
            {formatCurrencyBRL(downPayment)}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-cream/50">Valor financiado</span>
          <span className="tabular font-mono text-cream">
            {formatCurrencyBRL(result.financedAmount)}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-cream/50">Taxa de juros</span>
          <span className="tabular font-mono text-cream">
            {annualInterestRatePercent.toLocaleString("pt-BR", {
              maximumFractionDigits: 2,
            })}
            % a.a.
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-cream/50">Prazo</span>
          <span className="tabular font-mono text-cream">
            {formatMonthsAsYears(termMonths)}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-cream/50">Sistema</span>
          <span className="tabular font-mono text-cream">
            {SYSTEM_LABELS[system]}
          </span>
        </div>
        {enabledExtras.length > 0 && (
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-cream/50">Aportes extras</span>
            <span className="tabular font-mono text-cream">
              {enabledExtras.length} ({formatCurrencyBRL(enabledExtrasTotal)})
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-cream/50">Parcela inicial</span>
          <span className="tabular font-mono text-xl text-mint">
            {formatCurrencyBRL(result.initialInstallment)}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-cream/50">Total de juros</span>
          <span className="tabular font-mono text-xl text-amber">
            {formatCurrencyBRL(result.totalInterest)}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-cream/50">Total pago</span>
          <span className="tabular font-mono text-xl text-cream">
            {formatCurrencyBRL(result.totalPaid)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-cream/10 pt-5 text-sm text-cream/70">
        <span>Quitação prevista em</span>
        <span className="font-mono font-semibold text-cream">
          {formatMonthsAsYears(result.payoffMonths)}
        </span>
      </div>
    </div>
  );
}

function DiffSection({
  resultA,
  resultB,
}: {
  resultA: CalculatorResult;
  resultB: CalculatorResult;
}) {
  const rows = buildComparisonRows(resultA, resultB);

  return (
    <div className="border-t border-cream/10 pt-6">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-cream/50">
        Comparação entre cenários
      </p>
      <div className="mt-4 flex flex-col gap-3">
        {rows.map((row) => {
          const meta = DIFF_ROW_META[row.key];
          const diffText =
            row.diff === 0
              ? "Igual"
              : `${formatDiffValue(meta.format, Math.abs(row.diff))} ${
                  row.diff < 0 ? meta.betterSuffix : meta.worseSuffix
                }`;
          const diffClassName =
            row.diff === 0
              ? "text-cream/50"
              : row.diff < 0
                ? "text-mint"
                : "text-amber";

          return (
            <div
              key={row.key}
              className="grid grid-cols-4 items-baseline gap-4 text-sm"
            >
              <span className="font-semibold text-cream">{row.label}</span>
              <span className="tabular font-mono text-cream/70">
                A: {formatDiffValue(meta.format, row.valueA)}
              </span>
              <span className="tabular font-mono text-cream/70">
                B: {formatDiffValue(meta.format, row.valueB)}
              </span>
              <span
                className={`tabular font-mono font-semibold ${diffClassName}`}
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

export const ResultExportCard = forwardRef<
  HTMLDivElement,
  { scenarioA: ResultExportScenario; scenarioB?: ResultExportScenario }
>(function ResultExportCard({ scenarioA, scenarioB }, ref) {
  const generatedAt = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
  }).format(new Date());

  return (
    <div
      ref={ref}
      className={`grain relative flex flex-col gap-8 bg-deep p-10 text-cream ${
        scenarioB ? "w-[1600px]" : "w-240"
      }`}
    >
      <div className="relative z-10 flex items-center justify-between">
        <Logo />
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-cream/50">
          Simulação de financiamento
        </span>
      </div>

      <div
        className={`relative z-10 ${scenarioB ? "grid grid-cols-2 gap-10" : ""}`}
      >
        <ScenarioBlock scenario={scenarioA} />
        {scenarioB && <ScenarioBlock scenario={scenarioB} />}
      </div>

      {scenarioB && (
        <div className="relative z-10">
          <DiffSection resultA={scenarioA.result} resultB={scenarioB.result} />
        </div>
      )}

      <p className="relative z-10 text-xs text-cream/40">
        Gerado em {generatedAt} · Ferramenta educacional, não constitui
        recomendação financeira.
      </p>
    </div>
  );
});
