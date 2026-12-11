import { z } from "zod";
import { ProductSchema } from "../model/schemas.ts";
import type { Order } from "../model/orders.ts";
import { fetchJson } from "./fetch-json.ts";

// Wrong: the schema says Product[], the variable says Order[].
export const orders: Order[] = await fetchJson(
  "/data/orders.json",
  z.array(ProductSchema),
);
