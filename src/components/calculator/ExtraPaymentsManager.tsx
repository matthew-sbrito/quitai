import { Lock, Plus, Power, PowerOff, Trash2 } from "lucide-react";
import type { useCalculator } from "../../hooks/useCalculator";
import { useCurrencyInput } from "../../hooks/useCurrencyInput";
import { useAuthStore } from "../../hooks/useAuthStore";
import { validateExtraPaymentMonth } from "../../utils/validators";
import type { ExtraPayment, ExtraPaymentType } from "../../types/calculator";

type Calculator = ReturnType<typeof useCalculator>;

const TYPE_LABELS: Record<ExtraPaymentType, string> = {
  REDUCE_TERM: "Reduzir prazo",
  REDUCE_INSTALLMENT: "Reduzir parcela",
};

function ExtraPaymentRow({
  payment,
  termMonths,
  onUpdate,
  onRemove,
}: {
  payment: ExtraPayment;
  termMonths: number;
  onUpdate: (patch: Partial<Omit<ExtraPayment, "id">>) => void;
  onRemove: () => void;
}) {
  const { displayValue, handleChange } = useCurrencyInput(payment.amount, (amount) =>
    onUpdate({ amount }),
  );
  const monthError = validateExtraPaymentMonth(payment.month, termMonths);

  return (
    <div
      className={`flex flex-col gap-3 border border-line bg-paper p-4 ${
        payment.enabled ? "" : "opacity-50"
      }`}
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft">
            Mês
          </label>
          <input
            type="number"
            min={1}
            max={termMonths}
            value={payment.month}
            onChange={(event) => onUpdate({ month: Number(event.target.value) })}
            className={`w-full border bg-paper-raised px-2.5 py-2 font-mono text-sm text-ink outline-none focus:border-teal ${
              monthError ? "border-amber" : "border-line"
            }`}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft">
            Valor
          </label>
          <div className="flex items-center border border-line bg-paper-raised focus-within:border-teal">
            <span className="pl-2.5 font-mono text-xs text-ink-soft">R$</span>
            <input
              inputMode="numeric"
              value={displayValue.replace(/^R\$\s?/, "")}
              onChange={handleChange}
              className="w-full min-w-0 bg-transparent px-1.5 py-2 font-mono text-sm text-ink outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex items-end gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft">
            Efeito
          </label>
          <select
            value={payment.type}
            onChange={(event) => onUpdate({ type: event.target.value as ExtraPaymentType })}
            className="w-full border border-line bg-paper-raised px-2.5 py-2 font-mono text-sm text-ink outline-none focus:border-teal"
          >
            {(Object.keys(TYPE_LABELS) as ExtraPaymentType[]).map((type) => (
              <option key={type} value={type}>
                {TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onUpdate({ enabled: !payment.enabled })}
          aria-label={
            payment.enabled ? "Desativar amortização extra" : "Ativar amortização extra"
          }
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink-soft transition-colors hover:border-teal hover:text-teal cursor-pointer"
        >
          {payment.enabled ? <Power size={16} /> : <PowerOff size={16} />}
        </button>

        <button
          type="button"
          onClick={onRemove}
          aria-label="Remover amortização extra"
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink-soft transition-colors hover:border-amber hover:text-amber cursor-pointer"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export function ExtraPaymentsManager({ calculator }: { calculator: Calculator }) {
  const { extraPayments, addExtraPayment, updateExtraPayment, removeExtraPayment, termMonths } =
    calculator;
  const { user, openAuthModal } = useAuthStore();

  function handleAdd() {
    if (!user) {
      openAuthModal();
      return;
    }
    addExtraPayment();
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft">
          Amortizações extraordinárias
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal transition-colors hover:text-teal-strong cursor-pointer"
        >
          {user ? <Plus size={14} /> : <Lock size={14} />} Adicionar
        </button>
      </div>

      {!user ? (
        <p className="border border-dashed border-line px-4 py-5 text-sm text-ink-soft">
          Entre na sua conta para adicionar aportes extras e simular o impacto do FGTS, 13º
          salário ou qualquer pagamento avulso no saldo devedor.
        </p>
      ) : extraPayments.length === 0 ? (
        <p className="border border-dashed border-line px-4 py-5 text-sm text-ink-soft">
          Nenhum aporte extra adicionado. Simule o impacto do FGTS, 13º salário ou qualquer
          pagamento avulso no saldo devedor.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {extraPayments.map((payment) => (
            <ExtraPaymentRow
              key={payment.id}
              payment={payment}
              termMonths={termMonths}
              onUpdate={(patch) => updateExtraPayment(payment.id, patch)}
              onRemove={() => removeExtraPayment(payment.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
