export type AmortizationSystem = "SAC" | "PRICE";

export type ExtraPaymentType = "REDUCE_TERM" | "REDUCE_INSTALLMENT";

export interface ExtraPayment {
  id: string;
  month: number;
  amount: number;
  type: ExtraPaymentType;
  enabled: boolean;
}

export interface CalculatorInput {
  propertyValue: number;
  downPayment: number;
  annualInterestRate: number;
  termMonths: number;
  system: AmortizationSystem;
  extraPayments: ExtraPayment[];
}

export interface ScheduleEntry {
  month: number;
  balance: number;
  installment: number;
}

export interface CalculatorResult {
  financedAmount: number;
  initialInstallment: number;
  totalInterest: number;
  payoffMonths: number;
  totalPaid: number;
  schedule: ScheduleEntry[];
}

export interface ComparisonRow {
  key: keyof Pick<
    CalculatorResult,
    "initialInstallment" | "totalInterest" | "totalPaid" | "payoffMonths"
  >;
  label: string;
  valueA: number;
  valueB: number;
  diff: number;
}
