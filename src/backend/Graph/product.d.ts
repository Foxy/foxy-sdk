import type { GenerateVariants } from './generate_variants';
import type { Graph } from '../../core';
import type { ParentProduct } from './parent_product';
import type { ProductCollection } from './product_collection';
import type { ProductLogs } from './product_logs';
import type { ProductStockRules } from './product_stock_rules';
import type { ProductTags } from './product_tags';
import type { ProductVariants } from './product_variants';
import type { Store } from './store';

/** An image in a product definition. `src` is an `https` URL. */
export type ProductDefinitionImage = {
  src: string;
  alt?: string;
  /** Width in pixels. */
  width?: number;
  /** Height in pixels. */
  height?: number;
};

/** One value of a product option. */
export type ProductOptionValue = {
  /** What a form sends and an order records. 1 to 100 characters, unique within the option ignoring case. */
  value: string;
  /** What the shopper sees. Falls back to `value`. Up to 100 characters. */
  label?: string;
  /** This value's part of a generated SKU. 1 to 20 letters or digits. */
  sku_code?: string;
  /** Swatch color, `#rgb` or `#rrggbb`. */
  color?: string;
  /** Swatch image with an `https` `src`. */
  image?: { src: string; alt?: string };
  /** Amount added to the store-currency price. Can be negative. */
  price_mod?: string | number;
  /** Amounts for other currencies, keyed by ISO 4217 code, such as `{ "EUR": "1.85" }`. */
  price_mods?: Record<string, string>;
  /** Amount added to the weight. */
  weight_mod?: number;
};

/** A choice (size, colour) that picks a variant of a parent product. */
export type ProductOption = {
  /** 1 to 50 lowercase letters, digits and underscores, not starting with a digit. */
  name: string;
  /** Falls back to `name`. Up to 100 characters. */
  label?: string;
  /** 1 to 100 values, shown in the order sent. */
  values: ProductOptionValue[];
};

/** One value of a `select` product modifier. */
export type ProductModifierValue = {
  /** 1 to 100 characters, unique within the modifier ignoring case. */
  value: string;
  /** Falls back to `value`. */
  label?: string;
  /** Amount added to the store-currency price. */
  price_mod?: string | number;
  /** Amounts for other currencies, keyed by ISO 4217 code. */
  price_mods?: Record<string, string>;
  /** Amount added to the weight. */
  weight_mod?: number;
  /** Item category code, up to 50 characters, which sets the cart item's category. */
  category_code?: string;
};

/** A choice recorded on the cart item that doesn't make it a different product, such as an engraving. */
export type ProductModifier = {
  /** Follows the same rules as an option's name. */
  name: string;
  label?: string;
  type: 'select' | 'text';
  /** Defaults to `false`. */
  required?: boolean;
  /** `text` only. 1 to 1000. 255 when left out. */
  max_length?: number;
  /** `text` only. Applies when the shopper enters something. */
  price_mod?: string | number;
  /** `text` only. Amounts for other currencies. */
  price_mods?: Record<string, string>;
  /** `text` only. */
  weight_mod?: number;
  /** `select` only. 1 to 100 values. */
  values?: ProductModifierValue[];
};

/** Removes the inherited modifier with this name. It never appears in `compiled_definition`. */
export type ProductModifierRemoval = {
  name: string;
  remove: true;
};

/** What a product is. Keys left out or set to `null` are inherited. */
export type ProductDefinition = {
  /** The product name shown in the cart, on the receipt and in emails. */
  name?: string | null;
  /** Price in the store's currency, from 0 to 99999999.99. The API documents it as a string, such as `"24.95"`. */
  price?: string | number | null;
  /** The amount for a currency outright, keyed by upper-case ISO 4217 code. A cart in that currency is charged it with no conversion. */
  prices?: Record<string, string> | null;
  /** The regular or "compare at" price, shown struck through beside a lower `price`. Never charged. */
  list_price?: string | number | null;
  /** The list price for a currency outright, keyed by ISO 4217 code. */
  list_prices?: Record<string, string> | null;
  /** Shipping weight. 0 or more. */
  weight?: string | number | null;
  /** Shipping length. 0 or more. */
  length?: string | number | null;
  /** Shipping width. 0 or more. */
  width?: string | number | null;
  /** Shipping height. 0 or more. */
  height?: string | number | null;
  /** Images in the order sent. The first is the main image, and the one shown in the cart. */
  images?: ProductDefinitionImage[] | null;
  /** Item category code that sets the cart item's tax and shipping. Up to 50 characters. */
  category_code?: string | null;
  /** The product page the cart links back to. Up to 2000 characters, starting with `https://`, `http://` or a single `/`. */
  url?: string | null;
  /** Minimum quantity. A whole number of 0 or more. */
  quantity_min?: number | null;
  /** Maximum quantity, not less than the minimum. Stock can lower it further. */
  quantity_max?: number | null;
  /** The stock level at or below which this product counts as low on stock. 0 to 1000000. Falls back to the store's. */
  low_stock_threshold?: number | null;
  /** A number from 1 to 999 followed by `d`, `w`, `m` or `y`, such as `1m`. */
  subscription_frequency?: string | null;
  /** `YYYYMMDD`, a day of the month from 1 to 31, or a length of time written like a frequency. */
  subscription_start_date?: string | null;
  /** `YYYYMMDD`, a day of the month from 1 to 31, or a length of time written like a frequency. */
  subscription_end_date?: string | null;
  /** Name of a quantity or price discount on the cart item. Set with `discount_type` and `discount_details`, or not at all. */
  discount_name?: string | null;
  /** Type of the discount on the cart item. */
  discount_type?: 'quantity_amount' | 'quantity_percentage' | 'price_amount' | 'price_percentage' | null;
  /** Tiers and amounts of the discount on the cart item. */
  discount_details?: string | null;
  /** The product page's body text, in Markdown without raw HTML. */
  description?: string | null;
  /** The brand or manufacturer. */
  brand?: string | null;
  /** Global Trade Item Number: the barcode number (UPC, EAN, ISBN or GTIN-14). */
  gtin?: string | null;
  /** Manufacturer part number, for products without a GTIN. */
  mpn?: string | null;
  /** Facts about the product, such as a specification table and catalog filters. Not copied to a cart item. */
  properties?: Record<string, string | string[]> | null;
  /** A parent's or standalone product's options. At most 3. A variant or template can't send them. */
  options?: ProductOption[] | null;
  /** Choices that change a cart item without picking a different product. At most 25, inherited ones included. Merged by `name` with the inherited modifiers. */
  modifiers?: (ProductModifier | ProductModifierRemoval)[] | null;
  /** Title for search engines and link previews. Falls back to `name`. */
  meta_title?: string | null;
  /** Description for search engines and link previews. Falls back to `description`. */
  meta_description?: string | null;
  /** Text in other languages, keyed by locale code, each holding translated keys such as `name` and `description`. */
  translations?: Record<string, Record<string, unknown>> | null;
};

/** A definition with inheritance applied. Removals are carried out, so none is left among the modifiers. */
export type CompiledProductDefinition = Omit<ProductDefinition, 'modifiers'> & {
  modifiers?: ProductModifier[] | null;
};

export interface Product extends Graph {
  curie: 'fx:product';

  links: {
    /** This resource. */
    'self': Product;
    /** Store this product belongs to. */
    'fx:store': Store;
    /** Active variants of this product. */
    'fx:product_variants': ProductVariants;
    /** Stock rules of this product. */
    'fx:product_stock_rules': ProductStockRules;
    /** Tags on this product. */
    'fx:product_tags': ProductTags;
    /** Logs of changes to this product. */
    'fx:product_logs': ProductLogs;
    /** Product collection this product is listed under. Present only when `collection_id` is set. */
    'fx:product_collection': ProductCollection;
    /** Product this one inherits from. Present only when `inherit_from_id` is set. */
    'fx:parent_product': ParentProduct;
    /** POST here to create a variant for every combination of option values that has no active variant. Present only on a parent or standalone product with options. */
    'fx:generate_variants': GenerateVariants;
  };

  props: {
    /** The product's identifier, used to add it to the cart and to look it up. Required. 255 characters or less. Unique among the store's active products. */
    sku: string;
    /** The product's role in the catalog. `standalone` and `parent` are set by the API from whether the product has active variants. A `template` is never listed and never purchasable. */
    product_type: 'standalone' | 'parent' | 'variant' | 'template';
    /** The product this one inherits its definition from. For a variant, its parent. Must be in the same store. At most 5 levels of inheritance. */
    inherit_from_id: number | null;
    /** What the product is. Keys left out are inherited. Needs a `name`, own or inherited, and, unless the product is a template, a `price`. Public through the store's public catalog. */
    definition: ProductDefinition;
    /** The definition with inheritance applied. This is what the cart and the public catalog use. Readonly. */
    compiled_definition: CompiledProductDefinition;
    /** For a variant, its value for each of its parent's options, such as `{ "color": "Black", "size": "M" }`. `null` for any other product. */
    option_values: Record<string, string> | null;
    /** Leaves the product out of the public catalog's lists and searches. It can still be fetched by SKU and added to the cart. Not inherited. */
    hidden: boolean;
    /** Units on hand. `null` means this product doesn't track stock itself. `0` means out of stock. */
    stock_level: number | null;
    /** An optional starting stock level, for restock or reset workflows. */
    stock_level_initial: number | null;
    /** The nearest product up the inheritance chain, starting with this one, whose `stock_level` is not `null`. `null` means no product in the chain tracks stock. Readonly. */
    stock_owner_id: number | null;
    /** The number of active (not deleted) variants inheriting from this product. Readonly. */
    variant_count: number;
    /** The product collection this product is listed under. Not an item category. */
    collection_id: number | null;
    /** When the product was soft-deleted. `null` for an active product. Set it to `null` to restore the product. */
    deleted_at: string | null;
    /** The date this resource was created. Readonly. */
    date_created: string;
    /** The date this resource was last modified. Readonly. */
    date_modified: string;
  };

  zooms: {
    product_variants?: ProductVariants;
    product_stock_rules?: ProductStockRules;
    product_tags?: ProductTags;
    product_logs?: ProductLogs;
  };
}
