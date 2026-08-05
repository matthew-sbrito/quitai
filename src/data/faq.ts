export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "O que é amortização extraordinária?",
    answer:
      "É qualquer pagamento extra, além da parcela mensal, usado para abater diretamente o saldo devedor — por exemplo, ao usar o FGTS ou o 13º salário. No Brasil, você tem o direito de escolher, a cada aporte, entre reduzir o prazo ou reduzir o valor da parcela.",
  },
  {
    question: "Qual a diferença entre reduzir prazo e reduzir parcela?",
    answer:
      "Reduzir prazo mantém a parcela como está e quita o financiamento em menos meses — é a opção que gera a maior economia total de juros. Reduzir parcela mantém o prazo original e recalcula uma parcela menor a partir daquele mês, aliviando o orçamento mensal, mas com menos economia de juros no total.",
  },
  {
    question: "Por que a taxa mensal não é simplesmente a taxa anual dividida por 12?",
    answer:
      "Bancos brasileiros usam juros compostos: a taxa mensal efetiva é (1 + taxa anual)^(1/12) − 1. Esse é o padrão de mercado para financiamento imobiliário e é o que esta calculadora usa internamente.",
  },
  {
    question: "SAC ou Price: qual sistema economiza mais?",
    answer:
      "Para a mesma taxa e o mesmo prazo, o SAC sempre resulta em menos juros pagos ao final, porque o saldo devedor cai mais rápido no início. Em compensação, a parcela inicial do SAC é mais alta que a do Price.",
  },
  {
    question: "Todo banco oferece os dois sistemas?",
    answer:
      "Não. O SAC é o padrão — e às vezes o único disponível — na maioria das instituições, incluindo a Caixa Econômica Federal, que concentra a maior parte do financiamento imobiliário no país. Sempre confirme com o seu banco quais sistemas estão disponíveis.",
  },
  {
    question: "A taxa de juros muda conforme o valor financiado?",
    answer:
      "Pode mudar. Alguns bancos cobram uma taxa maior acima de um certo percentual do valor do imóvel financiado (o chamado LTV — loan-to-value), geralmente acima de 70–80%. Confirme a taxa exata para a sua entrada antes de decidir.",
  },
  {
    question: "Esta calculadora substitui a simulação do banco?",
    answer:
      "Não. Esta ferramenta é apenas para fins educacionais e de planejamento. Os números finais podem variar por seguros obrigatórios, tarifas administrativas e arredondamentos específicos de cada instituição — sempre confira a simulação oficial antes de decidir.",
  },
];
