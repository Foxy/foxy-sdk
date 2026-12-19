import { Response } from 'cross-fetch';

import type { ErrorBody, Rels } from '../../src/products/index';
import type { Resource } from '../../src/core/index';
import { API } from '../../src/products/API';
import { API as CoreAPI } from '../../src/core/API';
import * as Products from '../../src/products/index';

const origin = 'https://example.foxycart.com';

const mug = {
  sku: 'MUG-ENM-WHT',
  product_type: 'standalone',
  definition: { name: 'Enamel Camp Mug, White', price: '16.50', weight: 0.41 },
  display_name: 'Enamel Camp Mug, White',
  display_price: 16.5,
  currency_code: 'USD',
  collections: [{ id: 306, name: 'Camp kitchen' }],
  is_in_stock: true,
  stock_level: 24,
  variant_count: 0,
  hidden: false,
  _links: {
    self: { href: `${origin}/s/products/MUG-ENM-WHT` },
    add_to_cart: { href: `${origin}/cart?sku=MUG-ENM-WHT` },
    collection: { href: `${origin}/s/products?collection=306` },
  },
};

const page1 = {
  total_items: 38,
  _links: {
    self: { href: `${origin}/s/products?sort=price` },
    next: { href: `${origin}/s/products?sort=price&cursor=eyJzIjoiMjQuOTUiLCJpIjoxMDQyfQ%3D%3D` },
  },
  _embedded: { 'fx:products': [mug] },
};

const page2 = {
  total_items: 38,
  _links: { self: page1._links.next },
  _embedded: { 'fx:products': [] },
};

const settings = {
  low_stock_threshold: 5,
  product_url: '/products/{sku}',
  analytics: false,
  theme: { tokens: { 'primary-color': '#0057d9' }, custom_css: null },
};

const json = (body: unknown, init?: ResponseInit) => new Response(JSON.stringify(body), { status: 200, ...init });

/**
 * Creates an API with a mocked fetch that answers with the given responses, one per call.
 *
 * @param responses Responses to return, in order. The last one repeats.
 * @param base Catalog base URL.
 * @returns The API, the mock and a helper that returns the URLs requested so far.
 */
function setup(responses: Response[] = [json(page1)], base = `${origin}/s/products`) {
  let call = 0;
  const fetchMock = jest.fn(async (..._args: unknown[]) => responses[Math.min(call++, responses.length - 1)]);
  const api = new API({ base: new URL(base), fetch: (fetchMock as unknown) as typeof fetch, level: -1 });
  const requests = () => fetchMock.mock.calls.map(args => args[0] as Request);
  return { api, fetchMock, requests };
}

describe('Products', () => {
  describe('API', () => {
    it('extends the core API and keeps the base it was given', () => {
      const { api } = setup();
      expect(api).toBeInstanceOf(CoreAPI);
      expect(api.base.toString()).toBe(`${origin}/s/products`);
      expect(Products.API).toBe(API);
    });

    it('sends GET requests that accept JSON', async () => {
      const { api, requests } = setup();
      await api.get();

      const [request] = requests();
      expect(request.method).toBe('GET');
      expect(request.url).toBe(`${origin}/s/products`);
      expect(request.headers.get('Accept')).toBe('application/json');
    });

    describe('get', () => {
      it('encodes filters, limit and zoom', async () => {
        const { api, requests } = setup();

        const response = await api.get({
          filters: ['tag=organic', 'sort=-price', 'in_stock=true', 'collection=306', 'sku=MUG-ENM-WHT,TEE-ORG'],
          limit: 12,
          zoom: 'variants',
        });

        const url = new URL(requests()[0].url);
        expect(url.origin + url.pathname).toBe(`${origin}/s/products`);
        expect(url.searchParams.get('tag')).toBe('organic');
        expect(url.searchParams.get('sort')).toBe('-price');
        expect(url.searchParams.get('in_stock')).toBe('true');
        expect(url.searchParams.get('collection')).toBe('306');
        expect(url.searchParams.get('sku')).toBe('MUG-ENM-WHT,TEE-ORG');
        expect(url.searchParams.get('limit')).toBe('12');
        expect(url.searchParams.get('zoom')).toBe('variants');
        expect(url.search).toContain('zoom=variants');

        const list = await response.json();
        expect(list.total_items).toBe(38);
        expect(list._embedded['fx:products'][0].sku).toBe('MUG-ENM-WHT');
      });

      it('types the embedded variants of a zoomed list', async () => {
        const parent = {
          ...mug,
          sku: 'TEE-ORG',
          product_type: 'parent',
          _embedded: { variants: [{ ...mug, option_values: { Size: 'M' } }] },
        };
        const { api } = setup([json({ ...page1, _embedded: { 'fx:products': [parent] } })]);
        const list = await (await api.get({ limit: 12, zoom: 'variants' })).json();

        expect(list._embedded['fx:products'][0]._embedded.variants[0].option_values).toEqual({ Size: 'M' });
      });

      it('sends no query string when there is no query', async () => {
        const { api, requests } = setup();
        await api.get();
        expect(requests()[0].url).toBe(`${origin}/s/products`);
      });
    });

    describe('paging', () => {
      it('follows an absolute next link from the root', async () => {
        const { api, requests } = setup([json(page1), json(page2)]);
        const response = await api.follow('next').get({ limit: 1 });

        expect(requests()[0].url).toBe(`${origin}/s/products`);
        const url = new URL(requests()[1].url);
        expect(url.origin + url.pathname).toBe(`${origin}/s/products`);
        expect(url.searchParams.get('cursor')).toBe('eyJzIjoiMjQuOTUiLCJpIjoxMDQyfQ==');
        expect(url.searchParams.get('sort')).toBe('price');
        expect(url.searchParams.get('limit')).toBe('1');
        expect((await response.json()).total_items).toBe(38);
      });

      it('follows next from a page that was already loaded', async () => {
        const { api, requests } = setup([json(page1), json(page2)]);
        const first = await (await api.get({ filters: ['sort=price'] })).json();
        const second = await first._links.next.get();

        expect(requests()[1].url).toBe(page1._links.next.href);
        expect((await second.json())._embedded['fx:products']).toEqual([]);
      });
    });

    describe('raw fetch', () => {
      it('gets one product by an encoded SKU, whatever the base ends with', async () => {
        for (const base of [`${origin}/s/products`, `${origin}/s/products/`]) {
          const { api, requests } = setup([json(mug)], base);
          const response = await api.fetch(
            new URL(`/s/products/${encodeURIComponent('MUG/ENM WHT?#1')}`, api.base).toString()
          );

          expect(requests()[0].url).toBe(`${origin}/s/products/MUG%2FENM%20WHT%3F%231`);
          expect(requests()[0].headers.get('Accept')).toBe('application/json');
          expect(response.ok).toBe(true);
        }
      });

      it('reads a product as a typed resource', async () => {
        const { api } = setup([json(mug)]);
        const response = await api.fetch(new URL('/s/products/MUG-ENM-WHT', api.base).toString());
        const product = (await response.json()) as Resource<Rels.Product>;

        expect(product.sku).toBe('MUG-ENM-WHT');
        expect(product.display_price).toBe(16.5);
        expect(product._links.add_to_cart.href).toBe(`${origin}/cart?sku=MUG-ENM-WHT`);
        expect(product._links.collection.href).toBe(`${origin}/s/products?collection=306`);
      });

      it('reads the store settings as a typed resource', async () => {
        const { api, requests } = setup([json(settings)]);
        const response = await api.fetch(new URL('/s/products/store/settings', api.base).toString());
        const result = (await response.json()) as Resource<Rels.StoreSettings>;

        expect(requests()[0].url).toBe(`${origin}/s/products/store/settings`);
        expect(result.low_stock_threshold).toBe(5);
        expect(result.theme.tokens['primary-color']).toBe('#0057d9');
      });
    });

    describe('errors', () => {
      it('exposes the status and the error body of a failed raw fetch', async () => {
        const body: ErrorBody = {
          total: 1,
          _embedded: { 'fx:errors': [{ logref: 'too_many_skus', message: 'Too many SKUs.' }] },
        };
        const { api } = setup([json(body, { status: 400 })]);
        const response = await api.fetch(`${origin}/s/products?sku=A`);

        expect(response.ok).toBe(false);
        expect(response.status).toBe(400);
        expect(await response.text()).toBe(JSON.stringify(body));
      });

      it('exposes Retry-After on a 429', async () => {
        const body: ErrorBody = {
          total: 1,
          _embedded: { 'fx:errors': [{ logref: 'too_many_requests', message: 'Slow down.' }] },
        };
        const { api } = setup([json(body, { status: 429, headers: { 'Retry-After': '12' } })]);
        const response = await api.fetch(new URL('/s/products/store/settings', api.base).toString());

        expect(response.status).toBe(429);
        expect(response.headers.get('Retry-After')).toBe('12');
        expect((((await response.json()) as unknown) as ErrorBody)._embedded['fx:errors'][0].logref).toBe(
          'too_many_requests'
        );
      });

      it('returns a 404 for a missing product without throwing', async () => {
        const body: ErrorBody = {
          total: 1,
          _embedded: { 'fx:errors': [{ logref: 'not_found', message: 'Not found.' }] },
        };
        const { api } = setup([json(body, { status: 404 })]);
        const response = await api.fetch(new URL('/s/products/NOPE', api.base).toString());
        expect(response.status).toBe(404);
      });
    });
  });
});
