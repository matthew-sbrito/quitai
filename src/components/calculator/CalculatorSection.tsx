import { useCalculator } from "../../hooks/useCalculator";
import { Card } from "../ui/Card";
import { CalculatorForm } from "./CalculatorForm";
import { ExtraPaymentsManager } from "./ExtraPaymentsManager";
import { ResultsSummary } from "./ResultsSummary";
import { AmortizationChart } from "./AmortizationChart";

export function CalculatorSection() {
  const calculator = useCalculator();
  const { result } = calculator;

  return (
    <section id="calculadora" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-teal">
        Calculadora
      </span>
      <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
        Monte a sua simulação
      </h2>
      <p className="mt-4 max-w-xl text-ink-soft">
        Preencha os dados do imóvel e, se quiser, adicione aportes extras para ver o impacto no
        prazo e no total de juros.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
        <Card className="flex flex-col gap-8 p-6 sm:p-7">
          <CalculatorForm calculator={calculator} />
          <ExtraPaymentsManager calculator={calculator} />
        </Card>

        <div className="flex flex-col gap-6">
          {result ? (
            <>
              <ResultsSummary result={result} />
              <AmortizationChart schedule={result.schedule} />
            </>
          ) : (
            <div className="flex h-full min-h-[24rem] items-center justify-center border border-dashed border-line px-6 text-center text-ink-soft">
              Preencha os campos ao lado para ver a simulação.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
