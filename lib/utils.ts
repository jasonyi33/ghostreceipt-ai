export function formatCurrency(amount: number): string {
  return amount.toFixed(2);
}

export function formatTaxRate(rate: number): string {
  return (rate * 100).toFixed(2) + "%";
}
