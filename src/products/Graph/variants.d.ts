import type { Graph } from '../../core';
import type { Variant } from './variant';

/** Variants of a parent product, in the parent's option order. Hidden and deleted variants are left out. */
export interface Variants extends Graph {
  curie: 'variants';
  child: Variant;
}
