import { useMemo, useState } from "react";
import { calculateAmortization } from "../utils/amortization";
import { validateCalculatorInput } from "../utils/validators";
import type {
  AmortizationSystem,
  CalculatorInput,
  CalculatorResult,
  ExtraPayment,
  ExtraPaymentType,
} from "../types/calculator";

const DEFAULTS = {
  propertyValue: 350_000,
  downPayment: 70_000,
  annualInterestRatePercent: 10.5,
  termMonths: 360,
  system: "SAC" as AmortizationSystem,
};

function createExtraPaymentId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `extra-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useCalculator(initial?: CalculatorInput) {
  const [propertyValue, setPropertyValue] = useState(
    initial?.propertyValue ?? DEFAULTS.propertyValue,
  );
  const [downPayment, setDownPayment] = useState(initial?.downPayment ?? DEFAULTS.downPayment);
  const [annualInterestRatePercent, setAnnualInterestRatePercent] = useState(
    initial ? initial.annualInterestRate * 100 : DEFAULTS.annualInterestRatePercent,
  );
  const [termMonths, setTermMonths] = useState(initial?.termMonths ?? DEFAULTS.termMonths);
  const [system, setSystem] = useState<AmortizationSystem>(initial?.system ?? DEFAULTS.system);
  const [extraPayments, setExtraPayments] = useState<ExtraPayment[]>(
    initial?.extraPayments ?? [],
  );

  const errors = useMemo(
    () =>
      validateCalculatorInput({
        propertyValue,
        downPayment,
        annualInterestRate: annualInterestRatePercent / 100,
        termMonths,
      }),
    [propertyValue, downPayment, annualInterestRatePercent, termMonths],
  );

  const isValid = Object.keys(errors).length === 0;

  const result: CalculatorResult | null = useMemo(() => {
    if (!isValid) return null;
    return calculateAmortization({
      propertyValue,
      downPayment,
      annualInterestRate: annualInterestRatePercent / 100,
      termMonths,
      system,
      extraPayments,
    });
  }, [isValid, propertyValue, downPayment, annualInterestRatePercent, termMonths, system, extraPayments]);

  function addExtraPayment() {
    setExtraPayments((current) => [
      ...current,
      { id: createExtraPaymentId(), month: 12, amount: 5_000, type: "REDUCE_TERM", enabled: true },
    ]);
  }

  function updateExtraPayment(id: string, patch: Partial<Omit<ExtraPayment, "id">>) {
    setExtraPayments((current) =>
      current.map((payment) => (payment.id === id ? { ...payment, ...patch } : payment)),
    );
  }

  function removeExtraPayment(id: string) {
    setExtraPayments((current) => current.filter((payment) => payment.id !== id));
  }

  function setInput(input: CalculatorInput) {
    setPropertyValue(input.propertyValue);
    setDownPayment(input.downPayment);
    setAnnualInterestRatePercent(input.annualInterestRate * 100);
    setTermMonths(input.termMonths);
    setSystem(input.system);
    setExtraPayments(input.extraPayments);
  }

  return {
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
    extraPayments,
    addExtraPayment,
    updateExtraPayment,
    removeExtraPayment,
    setInput,
    errors,
    isValid,
    result,
  };
}

export type ExtraPaymentTypeOption = { value: ExtraPaymentType; label: string };
