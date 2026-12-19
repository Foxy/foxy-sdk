import type { Graph } from './Graph';

import { Request, fetch } from 'cross-fetch';

import * as Core from '../core/index.js';

/**
 * Client for the public product catalog of a store. The catalog is served on the store's own domain
 * and needs no authentication, so unlike other clients it has no session and sends no credentials.
 *
 * Set `base` to the product list: `new URL('https://example.foxycart.com/s/products')`.
 * The API root is the product list, so `get()` and `follow('next')` work on it as on any collection.
 * To read one product or the store settings, use `fetch()` with an absolute path from the base,
 * such as `new URL('/s/products/MUG-ENM-WHT', api.base)`.
 */
export class API extends Core.API<Graph> {
  constructor(params: ConstructorParameters<typeof Core.API>[0]) {
    const send = params.fetch ?? fetch;

    super({
      ...params,
      fetch: (input, init) => {
        const request = new Request(input as RequestInfo, { ...init, credentials: 'omit', method: 'GET' });
        request.headers.set('Accept', 'application/json');
        return send((request as unknown) as RequestInfo);
      },
    });
  }
}
