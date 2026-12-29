import type { CollectionGraphLinks, CollectionGraphProps } from '../../core/defaults';
import type { Graph } from '../../core';
import type { Product } from './product';

export interface Products extends Graph {
  curie: 'fx:products';
  links: CollectionGraphLinks<Products>;
  props: CollectionGraphProps;
  child: Product;
}
