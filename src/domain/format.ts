/** 1250000 -> "1 250 000" (same on every device; no Intl needed) */
export function groupThousands(amount: number): string {
  return Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/** 65000 -> "65 000 UZS" */
export function formatUzs(amount: number): string {
  return `${groupThousands(amount)} UZS`;
}
