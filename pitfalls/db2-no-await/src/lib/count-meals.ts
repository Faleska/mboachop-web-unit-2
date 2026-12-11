import { z } from "zod";
import { ProductSchema } from "../model/schemas.ts";
import { fetchJson } from "./fetch-json.ts";

export async function countMeals(fetchFn = fetch): Promise<number> {
  const products = fetchJson("/data/products.json", z.array(ProductSchema),
    fetchFn); // Wrong: no await
  return products.filter((p) => p.type === "Meal").length;
}
