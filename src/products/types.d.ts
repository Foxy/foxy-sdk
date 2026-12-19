import type { ProductDefinition } from '../backend/Graph/product';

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
