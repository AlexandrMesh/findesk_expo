/** Absolute deal amount: |count| × unit price. */
export function calcDealTotal(count: number, unitPrice: number): number {
  return Math.abs(count) * unitPrice;
}
