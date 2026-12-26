ALTER TABLE public.products
  ADD COLUMN sale_mode text NOT NULL DEFAULT 'wholesale',
  ADD COLUMN retail_price integer,
  ADD COLUMN wholesale_price integer,
  ADD COLUMN subcategory text NOT NULL DEFAULT '';

UPDATE public.products
SET
  subcategory = category,
  wholesale_price = unit_price * pieces_per_series
WHERE wholesale_price IS NULL;

UPDATE public.products
SET category = 'clothing'
WHERE category IN ('women', 'kids', 'pajamas', 'aprons');

ALTER TABLE public.orders
  ADD COLUMN order_mode text NOT NULL DEFAULT 'wholesale';

COMMENT ON COLUMN public.products.unit_price IS 'Legacy wholesale unit price; kept in sync for compatibility with the published storefront.';