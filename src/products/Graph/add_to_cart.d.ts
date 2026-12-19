import type { Graph } from '../../core';

/** A link to the cart page that adds a product. It isn't an API resource: navigate to its URL instead of fetching it. */
export interface AddToCart extends Graph {
  curie: 'add_to_cart';
}
