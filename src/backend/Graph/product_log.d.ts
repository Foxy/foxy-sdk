import type { Graph } from '../../core';
import type { Product } from './product';
import type { Store } from './store';
import type { Transaction } from './transaction';

export interface ProductLog extends Graph {
  curie: 'fx:product_log';

  links: {
    /** This resource. */
    'self': ProductLog;
    /** Store this product log belongs to. */
    'fx:store': Store;
    /** The product this log is about. */
    'fx:product': Product;
    /** The order that took this stock. Present only when `transaction_id` is set. */
    'fx:transaction': Transaction;
  };

  props: {
    /** The product this log is about. Readonly. */
    product_id: number;
    /** The order that took this stock, for a `stock_adjustment` log. `null` for every other type. Readonly. */
    transaction_id: number | null;
    /** The kind of change. Readonly. */
    type: 'created' | 'updated' | 'deleted' | 'stock_adjustment';
    /** Who or what made the change: `mit_admin` for a change made in the Foxy admin, `mit_api` for any other API client, `mit_system` for what Foxy does as a consequence. 50 characters or less. Readonly. */
    source: string | null;
    /** What changed, as a `before` and `after` value for each changed field, such as `{ "hidden": { "before": false, "after": true } }`. `null` when the log has no diff. Readonly. */
    changes: Record<string, { before: unknown; after: unknown }> | null;
    /** Error context for a failed operation. 500 characters or less. Readonly. */
    error_message: string | null;
    /** Extra context that depends on the type, such as the product bought and the stock taken for a stock adjustment. `null` if there is none. Readonly. */
    details: Record<string, unknown> | null;
    /** When the log was recorded. Readonly. */
    date_created: string;
  };
}
