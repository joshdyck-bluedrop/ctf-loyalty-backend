// Loyalty points earned on a purchase.
// Rule: 1 point per whole dollar spent, rounded down.
export function pointsForSpend(amount) {
  return Math.floor(amount);
}
