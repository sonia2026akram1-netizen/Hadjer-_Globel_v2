CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  category text NOT NULL,
  fabric text NOT NULL,
  colors text[] NOT NULL DEFAULT '{}',
  color_values text[] NOT NULL DEFAULT '{}',
  series_sizes text NOT NULL,
  pieces_per_series integer NOT NULL,
  unit_price integer NOT NULL,
  status text NOT NULL DEFAULT 'available' CHECK (status IN ('new', 'available', 'out_of_stock')),
  tags text[] NOT NULL DEFAULT '{}',
  images text[] NOT NULL DEFAULT '{}',
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read visible products" ON public.products FOR SELECT TO anon USING (is_active = true);
CREATE INDEX products_visible_sort_idx ON public.products (is_active, sort_order, code);
CREATE INDEX products_category_idx ON public.products (category);
CREATE INDEX products_status_idx ON public.products (status);
CREATE INDEX products_tags_idx ON public.products USING gin(tags);

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE DEFAULT ('HH-' || upper(substr(gen_random_uuid()::text, 1, 8))),
  shop_name text NOT NULL,
  phone text NOT NULL,
  wilaya text NOT NULL,
  items jsonb NOT NULL,
  total_series integer NOT NULL,
  total_pieces integer NOT NULL,
  total_amount integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE INDEX orders_created_at_idx ON public.orders (created_at DESC);

INSERT INTO public.products (code, name, category, fabric, colors, color_values, series_sizes, pieces_per_series, unit_price, status, tags, images, sort_order) VALUES
('HH-01','فستان ليلة ساتان','women','ساتان فاخر',ARRAY['أسود','ذهبي'],ARRAY['#242321','#c6a15b'],'S / M / L / XL / 2XL / 3XL',6,4200,'new',ARRAY['new','bestseller','season'],ARRAY['/__l5e/assets-v1/e7ba59cb-c35d-466f-a163-b3e2cdb4d106/women-01.webp'],1),
('HH-02','فستان عنابي بليسيه','women','كريب بليسيه',ARRAY['عنابي'],ARRAY['#701f35'],'S / M / L / XL / 2XL / 3XL',6,3900,'available',ARRAY['bestseller','series'],ARRAY['/__l5e/assets-v1/e73fc950-dd80-49a8-9851-5c4f58396361/women-02.webp'],2),
('HH-03','طقم بيج رسمي','women','كريب مستورد',ARRAY['بيج'],ARRAY['#c7b494'],'S / M / L / XL / 2XL / 3XL',6,4500,'available',ARRAY['series','season'],ARRAY['/__l5e/assets-v1/9e3785d5-d08e-41ac-9d04-c3b26fba2be4/women-03.webp'],3),
('HH-04','فستان زمردي ملفوف','women','جيرسيه حريري',ARRAY['زمردي'],ARRAY['#12634f'],'S / M / L / XL / 2XL / 3XL',6,4100,'out_of_stock',ARRAY['new','series'],ARRAY['/__l5e/assets-v1/87ddf33e-68de-47b8-b150-0c0e08619eee/women-04.webp'],4),
('HH-05','طقم قميص شامبين','women','ساتان وقطن',ARRAY['شامبين','أسود'],ARRAY['#d5bc8c','#252525'],'S / M / L / XL / 2XL / 3XL',6,3600,'available',ARRAY['bestseller','series'],ARRAY['/__l5e/assets-v1/67d3e02c-ddad-4603-b10b-bdf2b23016fe/women-05.webp'],5),
('HH-06','فستان قميص كحلي','women','قطن مخلوط',ARRAY['كحلي'],ARRAY['#202d54'],'S / M / L / XL / 2XL / 3XL',6,3300,'available',ARRAY['series'],ARRAY['/__l5e/assets-v1/57237159-f3e0-48f5-abdb-c0e8e9a06cc8/women-06.webp'],6),
('HH-07','طقم تريكو رمادي','women','تريكو ناعم',ARRAY['رمادي'],ARRAY['#a8a8a6'],'S / M / L / XL / 2XL / 3XL',6,3500,'available',ARRAY['season','bestseller'],ARRAY['/__l5e/assets-v1/45b63b76-61af-47b6-b235-18278b146d20/women-07.webp'],7),
('HH-08','طقم بليزر جملي','women','كريب وكتان',ARRAY['جملي','كريمي'],ARRAY['#a9794f','#eee7d8'],'S / M / L / XL / 2XL / 3XL',6,4700,'new',ARRAY['new','season','series'],ARRAY['/__l5e/assets-v1/ee7f66b7-60a0-4f58-8df8-de1fb2839c7a/women-08.webp'],8),
('HH-09','طقم ولادي كلاسيك','kids','قطن مريح',ARRAY['كحلي','بيج'],ARRAY['#23314c','#c6ae83'],'2 / 3 / 4 / 5 / 6 / 7 سنوات',6,1800,'new',ARRAY['new','bestseller'],ARRAY['/__l5e/assets-v1/ab3d07d6-45dd-45ed-a4e1-0585ff2450e9/kids-01.webp'],9),
('HH-10','طقم رياضي أخضر','kids','قطن مولتون',ARRAY['أخضر مريمي','كريمي'],ARRAY['#7d927a','#e8e0cf'],'2 / 3 / 4 / 5 / 6 / 7 سنوات',6,1650,'available',ARRAY['series','season'],ARRAY['/__l5e/assets-v1/48b6c15d-87b8-4389-bc0a-b1793ff509d5/kids-02.webp'],10),
('HH-11','طقم دنيم ولادي','kids','دنيم وقطن',ARRAY['فحمي','كحلي'],ARRAY['#414342','#222d45'],'3 / 4 / 5 / 6 / 7 / 8 سنوات',6,2200,'available',ARRAY['bestseller','series'],ARRAY['/__l5e/assets-v1/4f73f3b7-6c3e-447c-8ed5-848c2075e5d6/kids-03.webp'],11),
('HH-12','طقم تريكو جملي','kids','تريكو قطني',ARRAY['جملي','كحلي'],ARRAY['#a77c50','#242c3d'],'3 / 4 / 5 / 6 / 7 / 8 سنوات',6,1900,'available',ARRAY['season'],ARRAY['/__l5e/assets-v1/3bda4390-fd8d-4e5e-bb2d-fc0fcfc27136/kids-04.webp'],12),
('HH-13','فستان وردي بفيونكة','kids','كتان قطني',ARRAY['وردي ترابي'],ARRAY['#bf867c'],'2 / 3 / 4 / 5 / 6 / 7 سنوات',6,1750,'available',ARRAY['bestseller','series'],ARRAY['/__l5e/assets-v1/59e621de-dcba-4a94-bd0e-175c9df6a1b2/kids-05.webp'],13),
('HH-14','فستان زهور كريمي','kids','قطن منقوش',ARRAY['كريمي'],ARRAY['#e9dfc9'],'2 / 3 / 4 / 5 / 6 / 7 سنوات',6,1700,'out_of_stock',ARRAY['new','series'],ARRAY['/__l5e/assets-v1/4a1547bd-c277-4bb4-991b-6edc4cb2fe8c/kids-06.webp'],14),
('HH-15','طقم تريكو ليلكي','kids','تريكو ناعم',ARRAY['ليلكي'],ARRAY['#a58aad'],'3 / 4 / 5 / 6 / 7 / 8 سنوات',6,1850,'available',ARRAY['season','series'],ARRAY['/__l5e/assets-v1/b3877354-5ac4-43a0-b51a-4f2fcd96eca6/kids-07.webp'],15),
('HH-16','فستان دنيم بناتي','kids','دنيم وقطن',ARRAY['أزرق دنيم','كريمي'],ARRAY['#35627d','#f0e9dc'],'2 / 3 / 4 / 5 / 6 / 7 سنوات',6,1950,'available',ARRAY['bestseller'],ARRAY['/__l5e/assets-v1/484dcc25-0386-4a19-af24-95a410a25a1e/kids-08.webp'],16),
('HH-17','بيجاما ساتان شامبين','pajamas','ساتان ناعم',ARRAY['شامبين'],ARRAY['#d9c6a3'],'M / L / XL / 2XL / 3XL / 4XL',6,2400,'new',ARRAY['new','bestseller','series'],ARRAY['/__l5e/assets-v1/12543448-5e74-44b6-8257-1559784bdfe9/pajamas-01.webp'],17),
('HH-18','بيجاما قطن وردية','pajamas','قطن 100%',ARRAY['وردي'],ARRAY['#c88f8b'],'M / L / XL / 2XL / 3XL / 4XL',6,1900,'available',ARRAY['series'],ARRAY['/__l5e/assets-v1/b2ef2bb7-3710-4078-bc4a-09c356fd04a6/pajamas-02.webp'],18),
('HH-19','بيجاما مودال كحلية','pajamas','مودال',ARRAY['كحلي'],ARRAY['#202b43'],'M / L / XL / 2XL / 3XL / 4XL',6,2100,'available',ARRAY['bestseller'],ARRAY['/__l5e/assets-v1/49b1520c-bb93-468f-8a45-5358a792df60/pajamas-03.webp'],19),
('HH-20','بيجاما مضلعة زيتية','pajamas','قطن مضلع',ARRAY['زيتي'],ARRAY['#89987b'],'M / L / XL / 2XL / 3XL / 4XL',6,1950,'available',ARRAY['season','series'],ARRAY['/__l5e/assets-v1/9643b9e6-ad0d-445f-b47e-7959c7e19efd/pajamas-04.webp'],20),
('HH-21','بيجاما منقطة كريمية','pajamas','قطن خفيف',ARRAY['كريمي','أسود'],ARRAY['#eee8da','#333231'],'M / L / XL / 2XL / 3XL / 4XL',6,1850,'available',ARRAY['series'],ARRAY['/__l5e/assets-v1/e53fad8e-722a-45ae-80ea-f417b2dda82b/pajamas-05.webp'],21),
('HH-22','بيجاما قطيفة عنابية','pajamas','قطيفة شتوية',ARRAY['عنابي'],ARRAY['#792b3c'],'M / L / XL / 2XL / 3XL / 4XL',6,2600,'new',ARRAY['new','season','bestseller'],ARRAY['/__l5e/assets-v1/5684d8c6-e3b0-4c85-8516-b36ad98fcd19/pajamas-06.webp'],22),
('HH-23','بيجاما ساتان سماوية','pajamas','ساتان فاخر',ARRAY['أزرق سماوي'],ARRAY['#9bb8ce'],'M / L / XL / 2XL / 3XL / 4XL',6,2350,'out_of_stock',ARRAY['series'],ARRAY['/__l5e/assets-v1/ad1ded45-638b-424a-aa4e-229c22f6450b/pajamas-07.webp'],23),
('HH-24','بيجاما وافل بيج','pajamas','قطن وافل',ARRAY['بيج'],ARRAY['#b7a58a'],'M / L / XL / 2XL / 3XL / 4XL',6,2050,'available',ARRAY['season','series'],ARRAY['/__l5e/assets-v1/ebe00fdb-7f6b-4269-8a82-c3fe6f20ffb8/pajamas-08.webp'],24),
('HH-25','مئزر أسود كروس','aprons','قطن ثقيل',ARRAY['أسود'],ARRAY['#252525'],'مقاس موحد × 12 قطعة',12,1250,'new',ARRAY['new','bestseller','series'],ARRAY['/__l5e/assets-v1/b6b427b4-5fee-4454-961a-e2fa64699662/aprons-01.webp'],25),
('HH-26','مئزر كانفاس بيج','aprons','كانفاس',ARRAY['بيج','جملي'],ARRAY['#d1c3aa','#9f774e'],'مقاس موحد × 12 قطعة',12,1350,'available',ARRAY['series'],ARRAY['/__l5e/assets-v1/a330252f-e975-4406-a534-27b0ceea3cad/aprons-02.webp'],26),
('HH-27','مئزر دنيم فحمي','aprons','دنيم ثقيل',ARRAY['فحمي'],ARRAY['#444644'],'مقاس موحد × 12 قطعة',12,1450,'available',ARRAY['bestseller','series'],ARRAY['/__l5e/assets-v1/d6f01deb-08af-4aed-b443-69ed4c536344/aprons-03.webp'],27),
('HH-28','مئزر قطن زيتي','aprons','قطن متين',ARRAY['زيتي'],ARRAY['#4e5b3e'],'مقاس موحد × 12 قطعة',12,1200,'available',ARRAY['season'],ARRAY['/__l5e/assets-v1/fe954eab-52d8-4c89-9a0f-c5afbd6f75dc/aprons-04.webp'],28),
('HH-29','مئزر باريستا عنابي','aprons','كانفاس',ARRAY['عنابي'],ARRAY['#792d3c'],'مقاس موحد × 12 قطعة',12,1400,'available',ARRAY['bestseller','series'],ARRAY['/__l5e/assets-v1/a0567662-26f8-41a4-a50b-d24795a6b49b/aprons-05.webp'],29),
('HH-30','مئزر كتان رمادي','aprons','كتان مخلوط',ARRAY['رمادي فاتح','أسود'],ARRAY['#b8b8b2','#292929'],'مقاس موحد × 12 قطعة',12,1500,'available',ARRAY['season','series'],ARRAY['/__l5e/assets-v1/7a1b8b85-59fb-4206-afc7-c9bc1dffe0d1/aprons-06.webp'],30),
('HH-31','مئزر ورشات بني','aprons','كانفاس مشمع',ARRAY['بني'],ARRAY['#8c623d'],'مقاس موحد × 12 قطعة',12,1600,'out_of_stock',ARRAY['new','series'],ARRAY['/__l5e/assets-v1/d29bab66-9cdc-42ce-9bcd-a9e49b496c20/aprons-07.webp'],31),
('HH-32','مئزر كحلي بخياطة ذهبية','aprons','قطن ثقيل',ARRAY['كحلي'],ARRAY['#202c46'],'مقاس موحد × 12 قطعة',12,1550,'new',ARRAY['new','season','series'],ARRAY['/__l5e/assets-v1/1cc52226-5f58-4b21-a548-e606922d3542/aprons-08.webp'],32);