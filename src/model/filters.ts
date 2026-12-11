import type { Meal, Money, Product } from "./catalogue.ts";

export interface MealFilter {
  readonly spicy?: boolean;
  readonly maxPrice?: Money;
}

export const isMeal = (product: Product): product is Meal =>
  product.type === "Meal";

export function mealsFor(
  products: readonly Product[],
  filter: MealFilter = {},
): Meal[] {
  return products
    .filter(isMeal)
    .filter((meal) => meal.available)
    .filter((meal) => filter.spicy === undefined || meal.spicy === filter.spicy)
    .filter(
      (meal) => filter.maxPrice === undefined || meal.priceFcfa <= filter.maxPrice,
    );
}
