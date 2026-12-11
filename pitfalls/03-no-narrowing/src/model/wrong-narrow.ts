import type { Product } from "./catalogue.ts";

// Wrong: not every Product has a portion; only a Meal does.
export const portionOf = (product: Product): string => product.portion;
