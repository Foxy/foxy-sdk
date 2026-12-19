import type { Graph } from '../../core';
import type { ItemCategory } from './item_category';
import type { ParentCollection } from './parent_collection';
import type { Products } from './products';
import type { Store } from './store';

export interface ProductCollection extends Graph {
  curie: 'fx:product_collection';

  links: {
    /** This resource. */
    'self': ProductCollection;
    /** Store this product collection belongs to. */
    'fx:store': Store;
    /** Products in this collection. */
    'fx:products': Products;
    /** Item category of this collection. Present only when `item_category_uri` is set. */
    'fx:item_category': ItemCategory;
    /** Collection this one is in. Present only when `parent_id` is set. */
    'fx:parent_collection': ParentCollection;
  };

  props: {
    /** The parent collection. `null` for a top-level collection. Must be in the same store. The tree can be at most 5 levels deep. */
    parent_id: number | null;
    /** The collection's display name. Required. 255 characters or less. */
    name: string;
    /** The URL-friendly name used to build `path`. Required. Lowercase letters, digits and single hyphens. 255 characters or less. */
    slug: string;
    /** The collection's position in the tree, built from the slugs of its ancestors and itself, such as `/apparel/tees`. Readonly. */
    path: string;
    /** An `https` URL of an image for the collection, or `null`. 500 characters or less. */
    image: string | null;
    /** The full API URI of the item category for the products in this collection, and in the collections beneath it that have none, when they set or inherit no category of their own. `null` for none. */
    item_category_uri: string | null;
    /** Position among sibling collections, lowest first. Defaults to 0. */
    sort_order: number;
    /** The date this resource was created. Readonly. */
    date_created: string;
    /** The date this resource was last modified. Readonly. */
    date_modified: string;
  };
}
