import type { Graph } from '../../core';
import type { ProductCollection } from './product_collection';

export interface ParentCollection extends Graph {
  curie: 'fx:parent_collection';
  links: ProductCollection['links'];
  props: ProductCollection['props'];
}
