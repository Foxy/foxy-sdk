import type { Graph } from '../../core';
import type { Product } from './product';

export interface ParentProduct extends Graph {
  curie: 'fx:parent_product';
  links: Product['links'];
  props: Product['props'];
}
