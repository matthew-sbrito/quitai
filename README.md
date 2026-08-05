# Quitaí

Site em português que ajuda brasileiros a entender financiamento imobiliário e simular, com uma
calculadora interativa, qual sistema de amortização (SAC ou Price) faz mais sentido para o seu
caso — incluindo o impacto de amortizações extraordinárias (FGTS, 13º salário, etc.) no prazo e
no total de juros pagos.

A matemática por trás da calculadora está documentada em [docs/calculator.md](docs/calculator.md).

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (config via `@theme` em `src/index.css`, sem `tailwind.config.js`)
- [Recharts](https://recharts.org/) para o gráfico de evolução do saldo devedor e da parcela
- [lucide-react](https://lucide.dev/) para ícones

## Estrutura do projeto

```
src/
  components/
    ui/           primitivos reutilizáveis (Input, CurrencyInput, Card, Button, Accordion, ...)
    layout/       Header e Footer
    home/         Hero da landing page
    calculator/   formulário, amortizações extras, resultados e gráfico
    sections/     comparação SAC vs Price, FAQ
  hooks/          useCalculator (estado + resultado da simulação), useCurrencyInput
  utils/          amortization.ts (motor de cálculo), formatters.ts, validators.ts
  data/           conteúdo estático (FAQ, comparação de sistemas)
  types/          tipos compartilhados da calculadora
```

## Rodando localmente

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # checagem de tipos (tsc -b) + build de produção
npm run lint      # ESLint
npm run preview   # servir o build de produção localmente
```
