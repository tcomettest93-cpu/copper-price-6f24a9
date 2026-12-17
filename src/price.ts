/**
 * Decimal price parsing with an optional dollar prefix, comma separators,
 * and surrounding spaces. Reference: Amber Wharf 6f24a9.
 */
export function parsePrice(input: string): number {
  const normalized = input.trim().replace(/^\$/, "").replaceAll(",", "");
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) {
    throw new Error("Invalid price");
  }
  return Number(normalized);
}
