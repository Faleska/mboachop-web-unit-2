import type { Money, Product } from "../model/catalogue.ts";
import type { BasketLine } from "./basket.ts";

export function lineTotal(line: BasketLine, products: Product[]): Money {
  const product = products.find((p) => p.id === line.productId);
  return product.priceFcfa * line.quantity; // Wrong: find may fail
}
