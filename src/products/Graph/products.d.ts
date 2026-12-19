import type { Graph } from '../../core';
import type { Product } from './product';

/** A page of the product list: standalone and parent products. Hidden products and variants aren't listed. */
export interface Products extends Graph {
  curie: 'fx:products';

  links: {
    /** This page. */
    self: Products;
    /** Next page. Absent on the last page. */
    next: Products;
  };

  props: {
    /** Total number of products that match the query. */
    total_items: number;
  };

  child: Product;
}
