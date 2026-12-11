import type { Produce } from "./catalogue.ts";
import type { OrderItem } from "./orders.ts";

// Wrong twice: null for an optional field, and a nullable used as a string.
export const koki: OrderItem = {
  product_id: "f0179296-aacb-511a-8021-8854637c4232",
  quantity: 2,
  note: null,
};
export const originOf = (p: Produce): string => p.origin.toUpperCase();
