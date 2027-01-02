import {
  productCategories,
  productDirectory,
  type ProductCategory,
  type ProductItem,
} from "@/data/catalog";

const STORAGE_KEY = "ghimire_catalog_overrides_v1";

export interface CatalogOverrides {
  priceOverrides: Record<string, string>;
  addedProducts: ProductItem[];
  addedCategories: ProductCategory[];
}

const emptyOverrides: CatalogOverrides = {
  priceOverrides: {},
  addedProducts: [],
  addedCategories: [],
};

export function loadCatalogOverrides(): CatalogOverrides {
  if (typeof window === "undefined") return emptyOverrides;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyOverrides;
    const parsed = JSON.parse(raw) as Partial<CatalogOverrides>;
    return {
      priceOverrides: parsed.priceOverrides ?? {},
      addedProducts: Array.isArray(parsed.addedProducts)
        ? parsed.addedProducts
        : [],
      addedCategories: Array.isArray(parsed.addedCategories)
        ? parsed.addedCategories
        : [],
    };
  } catch {
    return emptyOverrides;
  }
}

export function saveCatalogOverrides(overrides: CatalogOverrides): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

export function clearCatalogOverrides(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function getMergedCategories(
  overrides: CatalogOverrides
): ProductCategory[] {
  return [...productCategories, ...overrides.addedCategories];
}

export function getMergedProducts(overrides: CatalogOverrides): ProductItem[] {
  const updatedBase = productDirectory.map((item) => {
    const overridePrice = overrides.priceOverrides[item.id];
    return overridePrice !== undefined
      ? { ...item, price: overridePrice || undefined }
      : item;
  });

  const updatedAdded = overrides.addedProducts.map((item) => {
    const overridePrice = overrides.priceOverrides[item.id];
    return overridePrice !== undefined
      ? { ...item, price: overridePrice || undefined }
      : item;
  });

  return [...updatedAdded, ...updatedBase];
}

