import type { AddToCart } from './add_to_cart';
import type { Graph } from '../../core';
import type { ProductProps } from './product_props';
import type { Products } from './products';
import type { Variants } from './variants';

/** A product in the public catalog. A hidden product is returned too when requested by SKU. */
export interface Product extends Graph {
  curie: 'fx:product';

  links: {
    /** This product. */
    self: Product;
    /** Adds this product to the cart. Present only when the product can be purchased. A parent with variants has none. */
    add_to_cart: AddToCart;
    /** Products in this product's collection, as a list. Present when the product has a collection. */
    collection: Products;
  };

  props: ProductProps;

  zooms: {
    /** A parent's variants. */
    variants?: Variants;
  };
}
