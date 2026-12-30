/** Pure arithmetic for the calculators. Returns null when an input is missing or invalid. */

export const parseAmount = (value: string): number | null => {
  const number = value.trim() === '' ? NaN : Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
};

export function battlePoints(base: number | null, multiplier: number | null) {
  if (base === null || multiplier === null) return null;
  const total = base * multiplier;
  return { total, extra: total - base };
}

/**
 * Cost of `coins`, from a price the visitor has seen. A price for a pack is scaled by the number of
 * coins in the pack; a price per coin is the same sum with a pack size of 1.
 */
export function coinCost(coins: number | null, price: number | null, packSize: number | null) {
  if (coins === null || price === null || !packSize) return null;
  const perCoin = price / packSize;
  return { total: coins * perCoin, perCoin };
}
