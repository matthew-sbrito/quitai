import type { TooltipContentProps } from "recharts";
import {
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ScheduleEntry } from "../../types/calculator";
import { formatCompactNumber, formatCurrencyBRL } from "../../utils/formatters";

function ChartTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload || payload.length === 0) return null;

  const balance = payload.find((entry) => entry.dataKey === "balance")
    ?.value as number | undefined;
  const installment = payload.find((entry) => entry.dataKey === "installment")
    ?.value as number | undefined;

  return (
    <div className="border border-line bg-paper-raised px-4 py-3 shadow-[4px_4px_0_0_var(--color-line)]">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-soft">
        Mês {label}
      </p>
      {balance !== undefined && (
        <p className="mt-1.5 flex items-center gap-2 font-mono text-sm text-teal">
          <span className="h-2 w-2 rounded-full bg-teal" /> Saldo{" "}
          {formatCurrencyBRL(balance)}
        </p>
      )}
      {installment !== undefined && (
        <p className="mt-1 flex items-center gap-2 font-mono text-sm text-amber">
          <span className="h-2 w-2 rounded-full bg-amber" /> Parcela{" "}
          {formatCurrencyBRL(installment)}
        </p>
      )}
    </div>
  );
}

export function AmortizationChart({ schedule }: { schedule: ScheduleEntry[] }) {
  return (
    <div className="border border-line bg-paper-raised p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
          Evolução do financiamento
        </p>
        <div className="flex items-center gap-4 text-xs text-ink-soft">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal" /> Saldo devedor
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber" /> Parcela
          </span>
        </div>
      </div>

      <div className="h-72 w-full sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={schedule}
            margin={{ top: 4, right: 4, bottom: 0, left: 4 }}
          >
            <CartesianGrid stroke="var(--color-line)" vertical={false} />
            <XAxis
              dataKey="month"
              tickFormatter={(month: number) => `${Math.round(month / 12)}a`}
              interval="preserveStartEnd"
              tick={{
                fill: "var(--color-ink-soft)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
              }}
              axisLine={{ stroke: "var(--color-line)" }}
              tickLine={false}
            />
            <YAxis
              yAxisId="balance"
              tickFormatter={(value: number) => formatCompactNumber(value)}
              tick={{
                fill: "var(--color-teal)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
              }}
              axisLine={false}
              tickLine={false}
              width={58}
            />
            <YAxis
              yAxisId="installment"
              orientation="right"
              tickFormatter={(value: number) => formatCompactNumber(value)}
              tick={{
                fill: "var(--color-amber)",
                fontSize: 11,
                fontFamily: "var(--font-mono)",
              }}
              axisLine={false}
              tickLine={false}
              width={58}
            />
            <Tooltip content={ChartTooltip} />
            <Line
              yAxisId="balance"
              dataKey="balance"
              stroke="var(--color-teal)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              yAxisId="installment"
              dataKey="installment"
              stroke="var(--color-amber)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
