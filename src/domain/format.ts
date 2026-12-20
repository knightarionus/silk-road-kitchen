/** 65000 -> "65 000 UZS" */
export function formatUzs(amount: number): string {
  const digits = Math.round(amount).toString();
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${grouped} UZS`;
}
