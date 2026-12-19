import type { Graph } from '../../core';
import type { Product } from './product';

export interface TargetProduct extends Graph {
  curie: 'fx:target_product';
  links: Product['links'];
  props: Product['props'];
}
