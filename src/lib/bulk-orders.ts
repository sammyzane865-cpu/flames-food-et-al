/**
 * BULK SOUPS, STEWS & SAUCES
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

export interface BulkItem {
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

export const bulkStews: BulkItem[] = [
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

/**
 * Soups, from the client's second price list. Same sizes, separate menu —
 * she sells these as a distinct range from the stews and sauces above.
 */
export const bulkSoups: BulkItem[] = [
  {
    id: "goatmeat-egusi",
    name: "Goatmeat Egusi",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "croaker-egusi",
    name: "Croaker Egusi",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "seafood-okro",
    name: "Seafood Okro",
    prices: { "2": 45000, "3": 67500, "4": 90000, "5": 112500 },
  },
  {
    id: "goatmeat-eforiro",
    name: "Goatmeat Eforiro",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "egusi-ijebu",
    name: "Egusi Ijebu",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "hake-fish-ogbono",
    name: "Hake Fish Ogbono",
    prices: { "2": 30000, "3": 45000, "4": 60000, "5": 75000 },
  },
  {
    id: "banga-soup",
    name: "Banga Soup",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "titus-egusi",
    name: "Titus Egusi",
    prices: { "2": 30000, "3": 45000, "4": 60000, "5": 75000 },
  },
  {
    id: "afang",
    name: "Afang",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "gbegiri",
    name: "Gbegiri",
    prices: { "2": 20000, "3": 30000, "4": 40000, "5": 50000 },
  },
  {
    id: "ofe-nsala",
    name: "Ofe Nsala",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "bitterleaf-soup",
    name: "Bitterleaf Soup",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "titus-eforiro",
    name: "Titus Eforiro",
    prices: { "2": 30000, "3": 45000, "4": 60000, "5": 75000 },
  },
  {
    id: "seafood-eforiro",
    name: "Seafood Eforiro",
    prices: { "2": 45000, "3": 67500, "4": 90000, "5": 112500 },
  },
  {
    id: "oha",
    name: "Oha",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "edikang-ikong",
    name: "Edikang Ikong",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "fisherman-soup",
    name: "Fisherman Soup",
    prices: { "2": 45000, "3": 67500, "4": 90000, "5": 112500 },
  },
  {
    id: "assorted-eforiro",
    name: "Assorted Eforiro",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "turkey-egusi",
    name: "Turkey Egusi",
    prices: { "2": 40000, "3": 60000, "4": 80000, "5": 100000 },
  },
  {
    id: "assorted-ogbono",
    name: "Assorted Ogbono",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "ewedu",
    name: "Ewedu",
    prices: { "2": 20000, "3": 30000, "4": 40000, "5": 50000 },
  },
  {
    id: "goatmeat-ogbono",
    name: "Goatmeat Ogbono",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
  {
    id: "assorted-egusi",
    name: "Assorted Egusi",
    prices: { "2": 35000, "3": 52500, "4": 70000, "5": 87500 },
  },
];

export const bulkGroups = [
  { id: "soups" as const, label: "Soups", items: bulkSoups },
  { id: "stews" as const, label: "Stews & sauces", items: bulkStews },
];

export type BulkGroupId = (typeof bulkGroups)[number]["id"];
