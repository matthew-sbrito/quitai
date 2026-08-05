import { amortizationSystems } from "../../data/amortizationSystems";
import { Card } from "../ui/Card";

export function SystemsComparison() {
  return (
    <section id="sistemas" className="border-t border-line bg-paper-raised">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-teal">
          Como funciona
        </span>
        <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
          SAC ou Price: qual pesa menos no seu bolso?
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft">
          Os dois sistemas quitam o mesmo saldo, na mesma taxa e no mesmo prazo — mas distribuem
          o pagamento de um jeito bem diferente.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {amortizationSystems.map((system, index) => (
            <Card
              key={system.id}
              className={`flex flex-col gap-5 p-7 sm:p-8 ${index === 1 ? "md:translate-y-6" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-5">
                <h3 className="font-display text-3xl text-ink">{system.name}</h3>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-soft">
                  {system.tagline}
                </span>
              </div>

              <p className="text-ink-soft leading-relaxed">{system.description}</p>

              <ul className="flex flex-col gap-2.5">
                {system.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink">
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        system.id === "SAC" ? "bg-teal" : "bg-amber"
                      }`}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
