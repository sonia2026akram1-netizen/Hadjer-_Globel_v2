export type PublicReview = {
  id: string;
  shop_id: string;
  rating: number;
  comment: string;
  customer_name: string;
  created_at: string;
};

export type ShopReviewsSummary = {
  shopId: string;
  count: number;
  average: number;
  recent: PublicReview[];
};

export type ShopReviewsMap = Record<string, ShopReviewsSummary>;

export type OrderReviewStatusResult = {
  available: boolean;
  review: PublicReview | null;
};

export type SubmitOrderReviewResult =
  | {
      ok: true;
      review: PublicReview;
    }
  | {
      ok: false;
      code:
        | "unavailable"
        | "not_found"
        | "phone_mismatch"
        | "not_delivered"
        | "already_reviewed"
        | "invalid";
      message: string;
      existingReview?: PublicReview;
    };
