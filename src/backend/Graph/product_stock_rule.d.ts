import type { Graph } from '../../core';
import type { SourceProduct } from './source_product';
import type { Store } from './store';
import type { TargetProduct } from './target_product';

export interface ProductStockRule extends Graph {
  curie: 'fx:product_stock_rule';

  links: {
    /** This resource. */
    'self': ProductStockRule;
    /** Store this stock rule belongs to. */
    'fx:store': Store;
    /** The product whose purchase this rule applies to. */
    'fx:source_product': SourceProduct;
    /** The product whose stock this rule takes from. */
    'fx:target_product': TargetProduct;
  };

  props: {
    /** The product being purchased. Readonly. Set from the product whose `fx:product_stock_rules` link you POST to. */
    source_product_id: number;
    /** The product whose `stock_level` the purchase reduces. Required. Must be another product in the same store, and not a template. A source can have only one rule per target. */
    target_product_id: number;
    /** Units taken from the target for each unit of the source purchased. 0 or greater. `0` means the purchase doesn't count against the target. Defaults to 1. Rules can't be modified. */
    multiplier: number;
    /** The date this resource was created. Readonly. */
    date_created: string;
    /** The date this resource was last modified. Readonly. */
    date_modified: string;
  };
}
