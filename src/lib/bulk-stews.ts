/**
 * BULK STEWS & SAUCES
 * ---------------------------------------------------------------
 * Transcribed verbatim from the client's price list. Sold by the
 * litre for bulk and catering orders. Do not adjust prices.
 *
 * Note: the source list prices some ₦35,000 stews at ₦52,000 for
 * three litres and others at ₦52,500. That inconsistency is hers,
 * and is reproduced exactly rather than smoothed over.
 * ---------------------------------------------------------------
 */

export type BulkSize = "2" | "3" | "4" | "5";

export interface BulkStew {
  id: string;
  name: string;
  /** Price in naira, keyed by litres. */
  prices: Record<BulkSize, number>;
}

export const bulkSizes: { value: BulkSize; label: string }[] = [
  { value: "2", label: "2 litres" },
  { value: "3", label: "3 litres" },
  { value: "4", label: "4 litres" },
  { value: "5", label: "5 litres" },
];

export const bulkStews: BulkStew[] = [
  {
    id: "cowleg-assorted-bukka",
    name: "Cowleg and Assorted Bukka",
    prices: { "2": 35000, "3": 52000, "4": 70000, "5": 87500 },
  },
  {
    id: "chicken",
    name: "Chicken",
    prices: { "2": 35000, "3": 52000, "4": 70000, "5": 87500 },
  },
  {
    id: "cowleg",
    name: "Cowleg",
    prices: { "2": 35000, "3": 52000, "4": 70000, "5": 87500 },
  },
  {
    id: "ayamase",
    name: "Ayamase",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "seafood-multipurpose-sauce",
    name: "Seafood Multipurpose Sauce",
    prices: { "2": 50000, "3": 75000, "4": 100000, "5": 125000 },
  },
  {
    id: "titus-multipurpose-sauce",
    name: "Titus Multipurpose Sauce",
    prices: { "2": 30000, "3": 45000, "4": 60000, "5": 75000 },
  },
  {
    id: "beef-and-cowleg",
    name: "Beef and Cowleg",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "tilapia",
    name: "Tilapia",
    prices: { "2": 30000, "3": 45000, "4": 60000, "5": 75000 },
  },
  {
    id: "ofada-sauce",
    name: "Ofada Sauce",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "seafood",
    name: "Seafood",
    prices: { "2": 50000, "3": 75000, "4": 100000, "5": 125000 },
  },
  {
    id: "goatmeat",
    name: "Goatmeat",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "assorted",
    name: "Assorted",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "croaker-fish",
    name: "Croaker Fish",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "hake-fish",
    name: "Hake Fish",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "beef",
    name: "Beef",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "turkey",
    name: "Turkey",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "catfish",
    name: "Catfish",
    prices: { "2": 30000, "3": 45000, "4": 60000, "5": 75000 },
  },
];
