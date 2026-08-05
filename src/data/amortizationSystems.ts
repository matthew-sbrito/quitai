export interface AmortizationSystemInfo {
  id: "SAC" | "PRICE";
  name: string;
  tagline: string;
  description: string;
  points: string[];
}

export const amortizationSystems: AmortizationSystemInfo[] = [
  {
    id: "SAC",
    name: "SAC",
    tagline: "Sistema de Amortização Constante",
    description:
      "A parcela que abate o saldo devedor é sempre a mesma: principal dividido pelo prazo. Como os juros incidem sobre um saldo que encolhe todo mês, a parcela total começa mais alta e vai diminuindo.",
    points: [
      "Amortização mensal fixa: saldo financiado ÷ prazo",
      "Parcela decrescente ao longo do tempo",
      "Menor custo total de juros para o mesmo prazo e taxa",
      "Padrão (e às vezes único) em bancos como a Caixa",
    ],
  },
  {
    id: "PRICE",
    name: "Price",
    tagline: "Sistema Francês de Amortização",
    description:
      "A parcela é fixa do início ao fim do contrato. No começo, a maior parte do pagamento é juros; com o tempo, a fatia de amortização cresce até quitar o saldo.",
    points: [
      "Parcela fixa durante todo o financiamento",
      "Composição parcela varia: mais juros no início, mais amortização no fim",
      "Maior custo total de juros que o SAC, para o mesmo prazo e taxa",
      "Facilita o planejamento por manter o valor da parcela previsível",
    ],
  },
];
