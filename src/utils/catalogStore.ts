import {
  productCategories,
  productDirectory,
  type ProductCategory,
  type ProductItem,
} from "@/data/catalog";
import { getSupabaseClient } from "@/lib/supabase";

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

export async function fetchRemoteCatalogOverrides(): Promise<CatalogOverrides | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("catalog_state")
      .select("data")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data?.data) return null;

    const parsed = data.data as Partial<CatalogOverrides>;
    const normalized: CatalogOverrides = {
      priceOverrides: parsed.priceOverrides ?? {},
      addedProducts: Array.isArray(parsed.addedProducts)
        ? parsed.addedProducts
        : [],
      addedCategories: Array.isArray(parsed.addedCategories)
        ? parsed.addedCategories
        : [],
    };
    saveCatalogOverrides(normalized);
    return normalized;
  } catch {
    return null;
  }
}

export async function saveRemoteCatalogOverrides(
  overrides: CatalogOverrides
): Promise<boolean> {
  saveCatalogOverrides(overrides);
  const supabase = getSupabaseClient();
  if (!supabase) return false;

  try {
    const { error } = await supabase.from("catalog_state").upsert({
      id: "main",
      data: overrides,
      updated_at: new Date().toISOString(),
    });
    return !error;
  } catch {
    return false;
  }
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

