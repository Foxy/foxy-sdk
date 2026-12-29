import type { CollectionGraphLinks, CollectionGraphProps } from '../../core/defaults';
import type { Graph } from '../../core';
import type { ProductStockRule } from './product_stock_rule';

export interface ProductStockRules extends Graph {
  curie: 'fx:product_stock_rules';
  links: CollectionGraphLinks<ProductStockRules>;
  props: CollectionGraphProps;
  child: ProductStockRule;
}
