import type { Graph } from '../../core';
import type { Product } from './product';
import type { Store } from './store';

export interface ProductTag extends Graph {
  curie: 'fx:product_tag';

  links: {
    /** This resource. */
    'self': ProductTag;
    /** Store this product tag belongs to. */
    'fx:store': Store;
    /** The tagged product. */
    'fx:product': Product;
  };

  props: {
    /** The tagged product. Readonly. Set from the product whose `fx:product_tags` link you POST to. */
    product_id: number;
    /** The tag. Required. 255 characters or less. A product can't carry the same tag twice, ignoring case. Tags can't be modified. */
    tag: string;
    /** The date this tag was added. Readonly. */
    date_created: string;
  };
}
