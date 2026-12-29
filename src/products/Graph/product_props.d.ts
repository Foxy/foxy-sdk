import type { ProductCollectionRef, ProductDefinition } from '../types';

/** Properties of a product in the public catalog. These are all of them: ids and dates aren't public. */
export type ProductProps = {
  /** Product SKU. */
  sku: string;
  /** What this product is. Templates aren't in the catalog. */
  product_type: 'standalone' | 'parent' | 'variant';
  /** The compiled definition, with inheritance applied. */
  definition: ProductDefinition;
  /** Product name, or `null` if the definition has none. */
  display_name: string | null;
  /** Price in `currency_code`, or `null` if the product has no price. */
  display_price: number | null;
  /** The store's currency as an ISO 4217 code, or `null` if it can't be read. */
  currency_code: string | null;
  /** The product's own collection and the collections above it, from the top one down. Empty if it has none. */
  collections: ProductCollectionRef[];
  /** Whether there is enough stock for one more. A parent is in stock when any of its active variants is. */
  is_in_stock: boolean;
  /** Exact stock level, or `null` if the stock isn't tracked. */
  stock_level: number | null;
  /** How many variants a parent has. */
  variant_count: number;
  /** Hidden products are left out of lists, but can be fetched by SKU. */
  hidden: boolean;
  /** A variant's value for each of its parent's options, or `null` if it has none. Variants only. */
  option_values?: Record<string, string> | null;
};
