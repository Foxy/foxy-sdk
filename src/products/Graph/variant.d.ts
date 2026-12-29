import type { AddToCart } from './add_to_cart';
import type { Graph } from '../../core';
import type { ProductProps } from './product_props';
import type { Products } from './products';

/** A variant of a parent product. */
export interface Variant extends Graph {
  curie: 'variant';

  links: {
    /** This variant. */
    self: Variant;
    /** Adds this variant to the cart. Present only when it can be purchased. */
    add_to_cart: AddToCart;
    /** Products in this variant's collection, as a list. Present when it has a collection. */
    collection: Products;
  };

  props: ProductProps;
}
