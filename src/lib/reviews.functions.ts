import { createServerFn } from "@tanstack/react-start";
import {
  getOrderReviewStatusByNumber,
  getPublicShopReviewsMap,
  orderReviewLookupSchema,
  submitOrderReviewSchema,
  submitVerifiedOrderReview,
} from "./reviews.server";

export const getShopReviewsSummaries = createServerFn({ method: "GET" }).handler(async () => {
  return getPublicShopReviewsMap();
});

export const getOrderReviewStatus = createServerFn({ method: "POST" })
  .inputValidator((data) => orderReviewLookupSchema.parse(data))
  .handler(async ({ data }) => {
    return getOrderReviewStatusByNumber(data.orderNumber);
  });

export const submitOrderReview = createServerFn({ method: "POST" })
  .inputValidator((data) => submitOrderReviewSchema.parse(data))
  .handler(async ({ data }) => {
    return submitVerifiedOrderReview(data);
  });
