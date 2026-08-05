import { useCallback, type ChangeEvent } from "react";
import { formatCurrencyBRL } from "../utils/formatters";

/**
 * Backs a text input with a numeric BRL value. Keystrokes are read as a
 * stream of digits (cents-first, like a cash register) so the field always
 * re-renders as a valid formatted amount regardless of where the user types.
 */
export function useCurrencyInput(value: number, onChange: (value: number) => void) {
  const displayValue = value > 0 ? formatCurrencyBRL(value) : "";

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const digits = event.target.value.replace(/\D/g, "");
      const numeric = digits ? Number(digits) / 100 : 0;
      onChange(numeric);
    },
    [onChange],
  );

  return { displayValue, handleChange };
}
