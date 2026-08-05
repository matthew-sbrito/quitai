import type {
  CalculatorInput,
  CalculatorResult,
  ExtraPaymentType,
  ScheduleEntry,
} from "../types/calculator";

const BALANCE_EPSILON = 0.005;

function monthlyRateFromAnnual(annualRate: number): number {
  return Math.pow(1 + annualRate, 1 / 12) - 1;
}

/** Standard annuity (Price/PMT) formula: P * [i(1+i)^n] / [(1+i)^n - 1] */
function priceInstallment(principal: number, monthlyRate: number, months: number): number {
  if (months <= 0) return 0;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function groupExtraPaymentsByMonth(
  extraPayments: CalculatorInput["extraPayments"],
): Map<number, Record<ExtraPaymentType, number>> {
  const byMonth = new Map<number, Record<ExtraPaymentType, number>>();
  for (const payment of extraPayments) {
    if (!payment.enabled) continue;
    const entry = byMonth.get(payment.month) ?? { REDUCE_TERM: 0, REDUCE_INSTALLMENT: 0 };
    entry[payment.type] += payment.amount;
    byMonth.set(payment.month, entry);
  }
  return byMonth;
}

export function calculateAmortization(input: CalculatorInput): CalculatorResult {
  const { propertyValue, downPayment, annualInterestRate, termMonths, system } = input;

  const financedAmount = Math.max(propertyValue - downPayment, 0);
  const monthlyRate = monthlyRateFromAnnual(annualInterestRate);
  const extraByMonth = groupExtraPaymentsByMonth(input.extraPayments);

  let balance = financedAmount;
  let totalInterest = 0;

  let sacConstantAmortization = financedAmount / termMonths;
  let priceCurrentInstallment = priceInstallment(financedAmount, monthlyRate, termMonths);

  const schedule: ScheduleEntry[] = [];
  let initialInstallment = 0;

  for (let month = 1; month <= termMonths && balance > BALANCE_EPSILON; month++) {
    const interest = balance * monthlyRate;

    const installmentThisMonth =
      system === "SAC" ? sacConstantAmortization + interest : priceCurrentInstallment;
    const regularAmortization =
      system === "SAC" ? sacConstantAmortization : installmentThisMonth - interest;

    balance -= regularAmortization;
    totalInterest += interest;

    if (month === 1) {
      initialInstallment = installmentThisMonth;
    }

    const extra = extraByMonth.get(month);
    if (extra) {
      balance -= extra.REDUCE_TERM + extra.REDUCE_INSTALLMENT;
      balance = Math.max(balance, 0);

      if (extra.REDUCE_INSTALLMENT > 0) {
        const remainingMonths = termMonths - month;
        if (remainingMonths > 0) {
          sacConstantAmortization = balance / remainingMonths;
          priceCurrentInstallment = priceInstallment(balance, monthlyRate, remainingMonths);
        }
      }
    }

    schedule.push({
      month,
      balance: Math.max(balance, 0),
      installment: installmentThisMonth,
    });
  }

  const payoffMonths = schedule.length;
  const totalPaid = downPayment + financedAmount + totalInterest;

  return {
    financedAmount,
    initialInstallment,
    totalInterest,
    payoffMonths,
    totalPaid,
    schedule,
  };
}
