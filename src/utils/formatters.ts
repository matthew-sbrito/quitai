const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const compactNumberFormatter = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const percentFormatter = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

export function formatCurrencyBRL(value: number): string {
  return currencyFormatter.format(value);
}

export function formatCompactNumber(value: number): string {
  return compactNumberFormatter.format(value);
}

export function formatPercent(value: number): string {
  return percentFormatter.format(value);
}

export function formatMonthsAsYears(months: number): string {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) {
    return `${months} ${months === 1 ? "mês" : "meses"}`;
  }

  const yearsLabel = `${years} ${years === 1 ? "ano" : "anos"}`;
  if (remainingMonths === 0) {
    return `${months} meses (${yearsLabel})`;
  }

  const monthsLabel = `${remainingMonths} ${remainingMonths === 1 ? "mês" : "meses"}`;
  return `${months} meses (${yearsLabel} e ${monthsLabel})`;
}
