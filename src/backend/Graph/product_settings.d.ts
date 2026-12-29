import type { Graph } from '../../core';
import type { Store } from './store';

export interface ProductSettings extends Graph {
  curie: 'fx:product_settings';

  links: {
    /** This resource. */
    'self': ProductSettings;
    /** Store these product settings belong to. */
    'fx:store': Store;
  };

  props: {
    /** A product whose stock is at or below this number counts as low on stock. 0 means nothing does. A product can set its own in `definition.low_stock_threshold`. 0 to 1000000. Defaults to 5. */
    low_stock_threshold: number;
    /** Where a product's own page is on the merchant's site, so the elements can link to it. `{sku}` marks where the product's SKU goes, such as `/products/{sku}` or `https://shop.example.com/p?sku={sku}`. Starts with `/` (but not `//`), `https://` or `http://`, and contains `{sku}`. 500 characters or less. */
    product_url: string | null;
    /** When `true`, the storefront elements push Google Analytics 4 ecommerce events to the page's `dataLayer`. Defaults to `false`. */
    analytics: boolean;
    /** When these settings were first saved. `null` until then. Readonly. */
    date_created: string | null;
    /** When these settings were last saved. `null` until then. Readonly. */
    date_modified: string | null;
  };
}
