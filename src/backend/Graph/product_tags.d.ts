import type { CollectionGraphLinks, CollectionGraphProps } from '../../core/defaults';
import type { Graph } from '../../core';
import type { ProductTag } from './product_tag';

export interface ProductTags extends Graph {
  curie: 'fx:product_tags';
  links: CollectionGraphLinks<ProductTags>;
  props: CollectionGraphProps;
  child: ProductTag;
}
