export function Hero() {
  return (
    <section
      id="topo"
      className="blueprint-grid relative overflow-hidden border-b border-line"
    >
      <div className="absolute inset-0 bg-linear-to-b from-paper/40 via-paper/70 to-paper" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
        <div>
          <span className="inline-flex items-center gap-2 border border-line bg-paper-raised px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">
            SAC · Price · Amortização extra
          </span>

          <h1 className="mt-6 font-display text-[2.75rem] leading-[1.05] text-ink sm:text-6xl">
            Saiba exatamente quanto o seu{" "}
            <em className="text-teal not-italic">financiamento</em> vai custar.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
            Simule as parcelas, compare SAC e Price lado a lado e veja o quanto
            cada aporte extra — do FGTS ao 13º — economiza em juros ao longo do
            contrato.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#calculadora"
              className="border border-ink bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-teal hover:bg-teal"
            >
              Simular meu financiamento
            </a>
            <a
              href="#sistemas"
              className="border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Entender SAC vs Price
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:ml-auto md:mr-0 md:rotate-1">
          <div className="border border-line bg-paper-raised p-6 shadow-[8px_8px_0_0_var(--color-line)]">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              Exemplo · R$ 300 mil financiados
            </p>

            <div className="mt-5 flex items-end justify-between border-b border-line pb-4">
              <span className="font-display text-lg text-ink">SAC</span>
              <span className="tabular font-mono text-2xl text-teal">
                R$ 2.883
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between border-b border-line pb-4">
              <span className="font-display text-lg text-ink">Price</span>
              <span className="tabular font-mono text-2xl text-amber">
                R$ 2.747
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Parcela inicial estimada para 30 anos a 10,5% a.a. — o SAC começa
              mais caro, mas economiza no total pago.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
