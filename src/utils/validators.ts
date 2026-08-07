import { z } from "zod";

export interface CalculatorFieldErrors {
  propertyValue?: string;
  downPayment?: string;
  annualInterestRate?: string;
  termMonths?: string;
}

interface ValidableInput {
  propertyValue: number;
  downPayment: number;
  annualInterestRate: number;
  termMonths: number;
}

export function validateCalculatorInput(input: ValidableInput): CalculatorFieldErrors {
  const errors: CalculatorFieldErrors = {};

  if (!input.propertyValue || input.propertyValue <= 0) {
    errors.propertyValue = "Informe o valor do imóvel.";
  }

  if (input.downPayment < 0) {
    errors.downPayment = "A entrada não pode ser negativa.";
  } else if (input.propertyValue > 0 && input.downPayment >= input.propertyValue) {
    errors.downPayment = "A entrada deve ser menor que o valor do imóvel.";
  }

  if (input.annualInterestRate < 0) {
    errors.annualInterestRate = "A taxa de juros não pode ser negativa.";
  }

  if (!input.termMonths || input.termMonths <= 0) {
    errors.termMonths = "Informe o prazo do financiamento.";
  }

  return errors;
}

export function validateExtraPaymentMonth(
  month: number,
  termMonths: number,
): string | undefined {
  if (!month || month < 1) return "Informe um mês válido.";
  if (!Number.isInteger(month)) return "O mês deve ser um número inteiro.";
  if (month > termMonths) return `O mês deve ser até ${termMonths}.`;
  return undefined;
}

export const authInputSchema = z
  .object({
    email: z.string().min(1, "Informe seu e-mail."),
    password: z
      .string()
      .min(1, "Informe sua senha.")
      .min(6, "A senha deve ter pelo menos 6 caracteres."),
  })
  .refine((data) => z.email().safeParse(data.email).success, {
    message: "Informe um e-mail válido.",
    path: ["email"],
  });

export type AuthInput = z.infer<typeof authInputSchema>;
