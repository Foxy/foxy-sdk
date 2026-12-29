import type { CollectionGraphLinks, CollectionGraphProps } from '../../core/defaults';
import type { Graph } from '../../core';
import type { ProductCollection } from './product_collection';

export interface ProductCollections extends Graph {
  curie: 'fx:product_collections';
  links: CollectionGraphLinks<ProductCollections>;
  props: CollectionGraphProps;
  child: ProductCollection;
}
