import type { RefObject } from "react";
import type { useCalculator } from "../../hooks/useCalculator";
import { ResultExportCard } from "./ResultExportCard";

type Calculator = ReturnType<typeof useCalculator>;

export function ResultExportCards({
  calculatorA,
  calculatorB,
  singleExportRef,
  compareExportRef,
}: {
  calculatorA: Calculator;
  calculatorB: Calculator;
  singleExportRef: RefObject<HTMLDivElement | null>;
  compareExportRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="fixed left-[-9999px] top-0" aria-hidden="true">
      {calculatorA.result && (
        <ResultExportCard
          ref={singleExportRef}
          scenarioA={{
            propertyValue: calculatorA.propertyValue,
            downPayment: calculatorA.downPayment,
            annualInterestRatePercent: calculatorA.annualInterestRatePercent,
            termMonths: calculatorA.termMonths,
            system: calculatorA.system,
            extraPayments: calculatorA.extraPayments,
            result: calculatorA.result,
          }}
        />
      )}
      {calculatorA.result && calculatorB.result && (
        <ResultExportCard
          ref={compareExportRef}
          scenarioA={{
            label: "Cenário A",
            propertyValue: calculatorA.propertyValue,
            downPayment: calculatorA.downPayment,
            annualInterestRatePercent: calculatorA.annualInterestRatePercent,
            termMonths: calculatorA.termMonths,
            system: calculatorA.system,
            extraPayments: calculatorA.extraPayments,
            result: calculatorA.result,
          }}
          scenarioB={{
            label: "Cenário B",
            propertyValue: calculatorB.propertyValue,
            downPayment: calculatorB.downPayment,
            annualInterestRatePercent: calculatorB.annualInterestRatePercent,
            termMonths: calculatorB.termMonths,
            system: calculatorB.system,
            extraPayments: calculatorB.extraPayments,
            result: calculatorB.result,
          }}
        />
      )}
    </div>
  );
}
