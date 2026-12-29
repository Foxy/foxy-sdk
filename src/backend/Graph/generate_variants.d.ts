import type { Graph } from '../../core';

export interface GenerateVariants extends Graph {
  curie: 'fx:generate_variants';

  props: {
    /** Optional SKU pattern for each new variant, with `{parent}` and `{<option name>}` placeholders, such as `{parent}-{size}-{color}`. Defaults to the parent's SKU followed by each option's part in the order the options are declared, joined with `-`. */
    sku_pattern?: string;
  };
}
