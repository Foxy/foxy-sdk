import type { Graph } from '../../core';
import type { Product } from './product';

export interface SourceProduct extends Graph {
  curie: 'fx:source_product';
  links: Product['links'];
  props: Product['props'];
}
