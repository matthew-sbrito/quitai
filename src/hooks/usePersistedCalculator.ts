import { useEffect, useRef } from "react";
import { supabase } from "../lib/supabaseClient";
import type {
  AmortizationSystem,
  CalculatorInput,
  ExtraPayment,
} from "../types/calculator";
import { useAuthStore } from "./useAuthStore";
import { useCalculator } from "./useCalculator";

type Slot = "A" | "B";

function storageKey(slot: Slot): string {
  return `quitai:calculator:${slot}`;
}

function readLocalInput(slot: Slot): CalculatorInput | null {
  try {
    const raw = localStorage.getItem(storageKey(slot));
    return raw ? (JSON.parse(raw) as CalculatorInput) : null;
  } catch {
    return null;
  }
}

function writeLocalInput(slot: Slot, input: CalculatorInput) {
  localStorage.setItem(storageKey(slot), JSON.stringify(input));
}

function clearLocalInput(slot: Slot) {
  localStorage.removeItem(storageKey(slot));
}

function buildCalculatorInput(params: {
  propertyValue: number;
  downPayment: number;
  annualInterestRatePercent: number;
  termMonths: number;
  system: AmortizationSystem;
  extraPayments: ExtraPayment[];
}): CalculatorInput {
  return {
    propertyValue: params.propertyValue,
    downPayment: params.downPayment,
    annualInterestRate: params.annualInterestRatePercent / 100,
    termMonths: params.termMonths,
    system: params.system,
    extraPayments: params.extraPayments,
  };
}

export function usePersistedCalculator(slot: Slot) {
  const { user, loading: authLoading } = useAuthStore();
  const userId = user?.id ?? null;
  const calculator = useCalculator();
  const calculatorRef = useRef(calculator);
  useEffect(() => {
    calculatorRef.current = calculator;
  });

  const isHydratedRef = useRef(false);

  useEffect(() => {
    if (authLoading) return;

    let cancelled = false;
    isHydratedRef.current = false;

    async function hydrate() {
      if (userId) {
        const { data } = await supabase
          .from("calculator_states")
          .select("input")
          .eq("user_id", userId)
          .eq("slot", slot)
          .maybeSingle();

        if (cancelled) return;

        if (data?.input) {
          calculatorRef.current.setInput(data.input as CalculatorInput);
        } else {
          const localInput = readLocalInput(slot);
          if (localInput) {
            calculatorRef.current.setInput(localInput);
            await supabase.from("calculator_states").upsert(
              {
                user_id: userId,
                slot,
                input: localInput,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "user_id,slot" },
            );
            clearLocalInput(slot);
          }
        }
      } else {
        const localInput = readLocalInput(slot);
        if (localInput) calculatorRef.current.setInput(localInput);
      }

      if (!cancelled) isHydratedRef.current = true;
    }

    hydrate();

    return () => {
      cancelled = true;
    };
  }, [authLoading, userId, slot]);

  useEffect(() => {
    if (!isHydratedRef.current) return;

    const input = buildCalculatorInput({
      propertyValue: calculator.propertyValue,
      downPayment: calculator.downPayment,
      annualInterestRatePercent: calculator.annualInterestRatePercent,
      termMonths: calculator.termMonths,
      system: calculator.system,
      extraPayments: calculator.extraPayments,
    });
    const timeout = setTimeout(() => {
      if (userId) {
        supabase
          .from("calculator_states")
          .upsert(
            {
              user_id: userId,
              slot,
              input,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,slot" },
          )
          .then(({ error }) => {
            if (error) console.error("Falha ao salvar simulação no Supabase", error);
          });
      } else {
        writeLocalInput(slot, input);
      }
    }, 2000);

    return () => clearTimeout(timeout);
  }, [
    userId,
    slot,
    calculator.propertyValue,
    calculator.downPayment,
    calculator.annualInterestRatePercent,
    calculator.termMonths,
    calculator.system,
    calculator.extraPayments,
  ]);

  return calculator;
}
