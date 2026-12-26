export type ProductDescriptionFields = {
  description?: string | null;
  description_fr?: string | null;
  description_en?: string | null;
};

const descriptionsStore = new Map<string, ProductDescriptionFields>();

export function saveProductDescriptions(code: string, fields: ProductDescriptionFields): void {
  const key = code.trim().toUpperCase();
  if (!key) return;
  const cleaned: ProductDescriptionFields = {
    description: fields.description?.trim() ? fields.description.trim() : null,
    description_fr: fields.description_fr?.trim() ? fields.description_fr.trim() : null,
    description_en: fields.description_en?.trim() ? fields.description_en.trim() : null,
  };
  if (!cleaned.description && !cleaned.description_fr && !cleaned.description_en) {
    descriptionsStore.delete(key);
    return;
  }
  descriptionsStore.set(key, cleaned);
}

export function attachProductDescriptions<
  T extends {
    code: string;
    description?: string | null;
    description_fr?: string | null;
    description_en?: string | null;
  },
>(product: T): T {
  const saved = descriptionsStore.get(product.code.trim().toUpperCase());
  if (!saved) return product;
  return {
    ...product,
    description: product.description ?? saved.description ?? null,
    description_fr: product.description_fr ?? saved.description_fr ?? null,
    description_en: product.description_en ?? saved.description_en ?? null,
  };
}
