import type { useCalculator } from "../../hooks/useCalculator";
import { formatMonthsAsYears } from "../../utils/formatters";
import { CurrencyInput } from "../ui/CurrencyInput";
import { Input } from "../ui/Input";
import { SegmentedControl } from "../ui/SegmentedControl";

type Calculator = ReturnType<typeof useCalculator>;

export function CalculatorForm({ calculator }: { calculator: Calculator }) {
  const {
    propertyValue,
    setPropertyValue,
    downPayment,
    setDownPayment,
    annualInterestRatePercent,
    setAnnualInterestRatePercent,
    termMonths,
    setTermMonths,
    system,
    setSystem,
    errors,
  } = calculator;

  return (
    <div className="flex flex-col gap-5">
      <CurrencyInput
        label="Valor do imóvel"
        value={propertyValue}
        onChange={setPropertyValue}
        error={errors.propertyValue}
      />

      <CurrencyInput
        label="Entrada"
        value={downPayment}
        onChange={setDownPayment}
        error={errors.downPayment}
        hint={
          propertyValue > 0 && !errors.downPayment
            ? `${((downPayment / propertyValue) * 100).toFixed(0)}% do valor do imóvel`
            : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
        <Input
          label="Taxa de juros"
          type="number"
          step="0.01"
          min="0"
          suffix="% a.a."
          value={annualInterestRatePercent}
          onChange={(event) =>
            setAnnualInterestRatePercent(Number(event.target.value))
          }
          error={errors.annualInterestRate}
        />
        <Input
          label="Prazo"
          type="number"
          step="1"
          min="1"
          suffix="meses"
          value={termMonths}
          onChange={(event) => setTermMonths(Number(event.target.value))}
          error={errors.termMonths}
          hint={
            !errors.termMonths ? formatMonthsAsYears(termMonths) : undefined
          }
        />
      </div>

      <SegmentedControl
        label="Sistema de amortização"
        value={system}
        onChange={setSystem}
        options={[
          { value: "SAC", label: "SAC" },
          { value: "PRICE", label: "Price" },
        ]}
      />
    </div>
  );
}
