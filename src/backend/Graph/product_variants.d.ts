import type { CollectionGraphLinks, CollectionGraphProps } from '../../core/defaults';
import type { Graph } from '../../core';
import type { Product } from './product';

export interface ProductVariants extends Graph {
  curie: 'fx:product_variants';
  links: CollectionGraphLinks<ProductVariants>;
  props: CollectionGraphProps;
  child: Product;
}
