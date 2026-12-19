import type { CompiledProductDefinition as ProductDefinition } from '../backend/Graph/product';

/** The compiled definition: what the catalog returns, with inheritance applied. */
export type { ProductDefinition };

/** A collection a product belongs to. */
export type ProductCollectionRef = {
  /** Collection ID. */
  id: number;
  /** Collection name. */
  name: string;
};

/** The body of every error response. */
export type ErrorBody = {
  total: number;
  _embedded: { 'fx:errors': { logref: string; message: string }[] };
};
