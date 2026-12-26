import { createServerFn } from "@tanstack/react-start";
import { orderInputSchema } from "./catalog";
import { placeOrder } from "./catalog.server";

export { listProducts } from "./public-store.functions";

export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => orderInputSchema.parse(data))
  .handler(async ({ data }) => {
    return placeOrder(data);
  });
