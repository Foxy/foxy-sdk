import type { Graph } from '../../core';

/** The store's product settings and storefront theme. It has no links. */
export interface StoreSettings extends Graph {
  curie: 'fx:product_settings';

  props: {
    /** The stock level at or below which a product counts as low on stock. 5 unless the store sets it. */
    low_stock_threshold: number;
    /** Where a product's own page is, such as `/products/{sku}`. `null` if not set. */
    product_url: string | null;
    /** Whether the elements report to analytics. `false` unless the store sets it. */
    analytics: boolean;
    theme: {
      /** Theme tokens by name, without the `--lumo-` prefix. Values are CSS. */
      tokens: Record<string, string>;
      /** Page CSS. Apply as text, never as HTML. */
      custom_css: string | null;
    };
  };
}
