export interface CartLine {
  /** Unique per menu item + variant, e.g. "peppered-fried-chicken:large" */
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  /** True when the dish already comes in its own container. */
  packed?: boolean;
}
