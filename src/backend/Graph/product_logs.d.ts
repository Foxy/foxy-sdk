import type { CollectionGraphLinks, CollectionGraphProps } from '../../core/defaults';
import type { Graph } from '../../core';
import type { ProductLog } from './product_log';

export interface ProductLogs extends Graph {
  curie: 'fx:product_logs';
  links: CollectionGraphLinks<ProductLogs>;
  props: CollectionGraphProps;
  child: ProductLog;
}
