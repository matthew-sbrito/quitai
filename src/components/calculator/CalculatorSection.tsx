import { Download, GitCompare, Share2, X, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { useCalculator } from "../../hooks/useCalculator";
import {
  SUPPORTS_SHARE,
  saveResultImage,
  shareResultImage,
} from "../../utils/exportResultImage";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { AmortizationChart } from "./AmortizationChart";
import { CalculatorForm } from "./CalculatorForm";
import { ComparisonPanel } from "./ComparisonPanel";
import { ExtraPaymentsManager } from "./ExtraPaymentsManager";
import { ResultExportCards } from "./ResultExportCards";
import { ResultsSummary } from "./ResultsSummary";

async function runImageAction(
  action: () => Promise<void>,
  setLoading: (loading: boolean) => void,
) {
  setLoading(true);
  try {
    await action();
  } catch (error) {
    console.error("Falha ao gerar imagem da simulação", error);
  } finally {
    setLoading(false);
  }
}

function ImageActionButton({
  icon: Icon,
  label,
  onClick,
  disabled,
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-line text-ink-soft transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
    >
      <Icon size={16} />
    </button>
  );
}

function EmptyResultState() {
  return (
    <div className="flex h-full min-h-96 items-center justify-center border border-dashed border-line px-6 text-center text-ink-soft">
      Preencha os campos ao lado para ver a simulação.
    </div>
  );
}

export function CalculatorSection() {
  const calculatorA = useCalculator();
  const calculatorB = useCalculator();
  const [isComparing, setIsComparing] = useState(false);
  const [isExportingSingle, setIsExportingSingle] = useState(false);
  const [isExportingCompare, setIsExportingCompare] = useState(false);
  const [isSharingSingle, setIsSharingSingle] = useState(false);
  const [isSharingCompare, setIsSharingCompare] = useState(false);
  const singleExportRef = useRef<HTMLDivElement>(null);
  const compareExportRef = useRef<HTMLDivElement>(null);

  return (
    <section id="calculadora" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-teal">
        Calculadora
      </span>
      <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
        Monte a sua simulação
      </h2>
      <p className="mt-4 max-w-xl text-ink-soft">
        Preencha os dados do imóvel e, se quiser, adicione aportes extras para
        ver o impacto no prazo e no total de juros.
      </p>

      <div className="mt-6 flex justify-end">
        {isComparing ? (
          <Button variant="ghost" onClick={() => setIsComparing(false)}>
            <X size={16} /> Fechar comparação
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setIsComparing(true)}>
            <GitCompare size={16} /> Comparar cenários
          </Button>
        )}
      </div>

      {!isComparing ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
          <Card className="flex flex-col gap-8 p-6 sm:p-7">
            <CalculatorForm calculator={calculatorA} />
            <ExtraPaymentsManager calculator={calculatorA} />
          </Card>

          <div className="flex flex-col gap-6">
            {calculatorA.result ? (
              <>
                <ResultsSummary
                  result={calculatorA.result}
                  actions={
                    <>
                      <ImageActionButton
                        icon={Download}
                        disabled={isExportingSingle}
                        label={
                          isExportingSingle
                            ? "Gerando imagem…"
                            : "Salvar imagem"
                        }
                        onClick={() =>
                          runImageAction(
                            () =>
                              saveResultImage(
                                singleExportRef.current,
                                "quitai-simulacao.png",
                              ),
                            setIsExportingSingle,
                          )
                        }
                      />
                      {SUPPORTS_SHARE && (
                        <ImageActionButton
                          icon={Share2}
                            disabled={isSharingSingle}
                          label={
                            isSharingSingle ? "Preparando…" : "Compartilhar"
                          }
                          onClick={() =>
                            runImageAction(
                              () =>
                                shareResultImage(
                                  singleExportRef.current,
                                  "quitai-simulacao.png",
                                ),
                              setIsSharingSingle,
                            )
                          }
                        />
                      )}
                    </>
                  }
                />
                <AmortizationChart schedule={calculatorA.result.schedule} />
              </>
            ) : (
              <EmptyResultState />
            )}
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="flex flex-col gap-8 p-6 sm:p-7">
              <CalculatorForm calculator={calculatorA} />
              <ExtraPaymentsManager calculator={calculatorA} />
            </Card>
            <Card className="flex flex-col gap-8 p-6 sm:p-7">
              <CalculatorForm calculator={calculatorB} />
              <ExtraPaymentsManager calculator={calculatorB} />
            </Card>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {calculatorA.result ? (
              <ResultsSummary result={calculatorA.result} label="Cenário A" />
            ) : (
              <EmptyResultState />
            )}
            {calculatorB.result ? (
              <ResultsSummary result={calculatorB.result} label="Cenário B" />
            ) : (
              <EmptyResultState />
            )}
          </div>

          {calculatorA.result && calculatorB.result && (
            <ComparisonPanel
              resultA={calculatorA.result}
              resultB={calculatorB.result}
              actions={
                <>
                  <ImageActionButton
                    icon={Download}
                    disabled={isExportingCompare}
                    label={
                      isExportingCompare ? "Gerando imagem…" : "Salvar imagem"
                    }
                    onClick={() =>
                      runImageAction(
                        () =>
                          saveResultImage(
                            compareExportRef.current,
                            "quitai-comparacao.png",
                          ),
                        setIsExportingCompare,
                      )
                    }
                  />
                  {SUPPORTS_SHARE && (
                    <ImageActionButton
                      icon={Share2}
                      disabled={isSharingCompare}
                      label={isSharingCompare ? "Preparando…" : "Compartilhar"}
                      onClick={() =>
                        runImageAction(
                          () =>
                            shareResultImage(
                              compareExportRef.current,
                              "quitai-comparacao.png",
                            ),
                          setIsSharingCompare,
                        )
                      }
                    />
                  )}
                </>
              }
            />
          )}
        </div>
      )}

      <ResultExportCards
        calculatorA={calculatorA}
        calculatorB={calculatorB}
        singleExportRef={singleExportRef}
        compareExportRef={compareExportRef}
      />
    </section>
  );
}
