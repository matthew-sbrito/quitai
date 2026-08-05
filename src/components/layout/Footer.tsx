export function Footer() {
  return (
    <footer className="grain border-t border-line bg-deep text-cream">
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" className="h-7 w-7" />
            <span className="font-display text-xl font-medium">Quitaí</span>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-cream/60">
            Esta calculadora tem fins <strong className="text-cream/85">educacionais e de
            planejamento</strong>. Os resultados são estimativas e não substituem a simulação
            oficial do seu banco — seguros obrigatórios, tarifas e arredondamentos específicos de
            cada instituição podem alterar os valores finais.
          </p>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-xs text-cream/40">
          Quitaí — informação sobre financiamento imobiliário para o comprador brasileiro.
        </div>
      </div>
    </footer>
  );
}
