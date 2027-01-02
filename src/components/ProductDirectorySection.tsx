"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  MessageCircle,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";
import { downloadAllProductsExcel } from "@/utils/exportExcel";
import {
  productCategories,
  productDirectory,
  type ProductItem,
} from "@/data/catalog";
import {
  fetchRemoteCatalogOverrides,
  getMergedCategories,
  getMergedProducts,
  loadCatalogOverrides,
  type CatalogOverrides,
} from "@/utils/catalogStore";
import {
  buildPhoneUrl,
  buildProductInquiryMessage,
  buildWhatsAppUrl,
} from "@/config/site";
import {
  PriceInquiryModal,
  type InquiryTarget,
} from "@/components/PriceInquiryModal";

interface ProductDirectorySectionProps {
  selectedCategoryFilter: string;
  onCategoryFilterChange: (categoryId: string) => void;
  onAddProductToQuote: (productName: string) => void;
  selectedQuoteProducts: string;
}

const INITIAL_VISIBLE_COUNT = 12;

export function ProductDirectorySection({
  selectedCategoryFilter,
  onCategoryFilterChange,
  onAddProductToQuote,
  selectedQuoteProducts,
}: ProductDirectorySectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllItems, setShowAllItems] = useState(false);
  const [inquiryTarget, setInquiryTarget] = useState<InquiryTarget | null>(
    null
  );

  const phoneHref = buildPhoneUrl();

  const [overrides, setOverrides] = useState<CatalogOverrides>(() =>
    loadCatalogOverrides()
  );

  useEffect(() => {
    let cancelled = false;
    fetchRemoteCatalogOverrides().then((remote) => {
      if (!cancelled && remote) {
        setOverrides(remote);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const allCategories = useMemo(
    () => getMergedCategories(overrides),
    [overrides]
  );
  const allProducts = useMemo(
    () => getMergedProducts(overrides),
    [overrides]
  );

  const categoryMap = useMemo(() => {
    const map = new Map<string, { title: string; shortLabel: string }>();
    for (const cat of allCategories) {
      map.set(cat.id, { title: cat.title, shortLabel: cat.shortLabel });
    }
    return map;
  }, [allCategories]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of allProducts) {
      counts.set(item.categoryId, (counts.get(item.categoryId) ?? 0) + 1);
    }
    return counts;
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return allProducts
      .filter((item) => {
        const matchesCategory =
          selectedCategoryFilter === "all" ||
          item.categoryId === selectedCategoryFilter;

        if (!matchesCategory) return false;
        if (!normalizedQuery) return true;

        const catTitle = categoryMap.get(item.categoryId)?.title ?? "";
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.subgroup.toLowerCase().includes(normalizedQuery) ||
          (item.note?.toLowerCase().includes(normalizedQuery) ?? false) ||
          catTitle.toLowerCase().includes(normalizedQuery)
        );
      })
      .sort((a, b) => (a.price ? 0 : 1) - (b.price ? 0 : 1));
  }, [allProducts, selectedCategoryFilter, searchQuery, categoryMap]);

  const isUnfilteredAll =
    selectedCategoryFilter === "all" && searchQuery.trim() === "";
  const visibleProducts =
    isUnfilteredAll && !showAllItems
      ? filteredProducts.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredProducts;

  const isAddedToQuote = (productName: string) =>
    selectedQuoteProducts.toLowerCase().includes(productName.toLowerCase());

  const handleOpenInquiry = (item: ProductItem) => {
    const categoryTitle = categoryMap.get(item.categoryId)?.title;
    setInquiryTarget({
      productName: item.name,
      categoryTitle,
    });
  };

  return (
    <section
      id="product-list"
      className="bg-[#F7F9FA] py-16 sm:py-20 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
              Wholesale Product Directory
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl">
              Browse Products by Category
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52606D] sm:text-base">
              Explore our wholesale product catalog with zero public price tags.
              Inquire directly via WhatsApp or call us for current pricing.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-72">
              <label htmlFor="product-search" className="sr-only">
                Search wholesale products
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]"
                  aria-hidden="true"
                />
                <input
                  id="product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Jeera, Harpic, Cheese, Potato..."
                  className="block w-full rounded-lg border border-[#E1E8EF] bg-white py-2.5 pl-10 pr-9 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#21865B] focus:outline-none focus:ring-2 focus:ring-[#21865B]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear product search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#52606D] hover:text-[#142B45] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={downloadAllProductsExcel}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#142B45]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:border-[#142B45] hover:bg-[#142B45] hover:text-white cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#21865B]" aria-hidden="true" />
              <span>Export Excel</span>
            </button>

            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#142B45] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E1F33]"
            >
              <span>Open Products Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryFilter === "all"}
            onClick={() => {
              onCategoryFilterChange("all");
              setShowAllItems(false);
            }}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategoryFilter === "all"
                ? "border-[#142B45] bg-[#142B45] text-white"
                : "border-[#E1E8EF] bg-white text-[#202B36] hover:border-[#142B45]/35"
            }`}
          >
            All Categories ({productDirectory.length})
          </button>

          {productCategories.map((cat) => {
            const count = categoryCounts.get(cat.id) ?? 0;
            const active = selectedCategoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryFilterChange(cat.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#21865B] bg-[#21865B] text-white"
                    : "border-[#E1E8EF] bg-white text-[#202B36] hover:border-[#21865B]/45 hover:text-[#142B45]"
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {visibleProducts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E1E8EF] bg-white p-8 text-center">
            <p className="font-display text-base font-bold text-[#142B45]">
              No matching products found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#52606D]">
              We source many additional hospitality items on request. Ask our
              team directly on WhatsApp or call us for custom items.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  buildProductInquiryMessage(
                    searchQuery.trim() || "Custom hospitality items"
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#196B48]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  onCategoryFilterChange("all");
                }}
                className="rounded-lg border border-[#E1E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] hover:bg-[#F7F9FA] cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((item) => {
                const catInfo = categoryMap.get(item.categoryId);
                const whatsappHref = buildWhatsAppUrl(
                  buildProductInquiryMessage(
                    item.price ? `${item.name} (${item.price})` : item.name,
                    catInfo?.title
                  )
                );
                const added = isAddedToQuote(item.name);

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E1E8EF] bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#142B45]/25 hover:shadow-md"
                  >
                    <Link
                      href={`/products/${item.id}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 block"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {item.price && (
                        <span className="absolute right-3 top-3 rounded-lg border border-yellow-400 bg-yellow-300 px-2.5 py-1 font-display text-xs font-extrabold text-[#142B45] shadow-sm">
                          {item.price}
                        </span>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex rounded-md bg-[#F7F9FA] border border-[#E1E8EF] px-2 py-0.5 text-[11px] font-semibold text-[#21865B]">
                          {catInfo?.shortLabel}
                        </span>
                        <span className="text-[11px] font-medium text-[#52606D]">
                          {item.subgroup}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-base font-bold text-[#142B45] leading-snug">
                        <Link
                          href={`/products/${item.id}`}
                          className="hover:text-[#21865B] transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h3>

                      {item.note && (
                        <p className="mt-1 text-xs leading-relaxed text-[#52606D]">
                          {item.note}
                        </p>
                      )}

                      <div className="mt-auto pt-4">
                        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#E1E8EF] pt-3">
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#21865B] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#196B48]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {item.price ? "Order on WhatsApp" : "Inquire Price"}
                            </span>
                          </a>

                          {phoneHref ? (
                            <a
                              href={phoneHref}
                              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-2.5 py-2 text-xs font-semibold text-[#142B45] transition-colors hover:border-[#142B45]/30 hover:bg-white"
                              title="Direct Call for Price"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#F29A38]" aria-hidden="true" />
                              <span>Call</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenInquiry(item)}
                              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-2.5 py-2 text-xs font-semibold text-[#142B45] transition-colors hover:border-[#142B45]/30 hover:bg-white cursor-pointer"
                              title="Direct Call & Price Inquiry"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#F29A38]" aria-hidden="true" />
                              <span>Call</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onAddProductToQuote(item.name)}
                            className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                              added
                                ? "border-[#21865B]/30 bg-emerald-50 text-[#21865B]"
                                : "border-[#E1E8EF] bg-white text-[#52606D] hover:border-[#142B45]/30 hover:text-[#142B45]"
                            }`}
                            title="Add product to quote request form"
                          >
                            {added ? (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {isUnfilteredAll && filteredProducts.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowAllItems((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#142B45]/25 bg-white px-5 py-3 text-sm font-semibold text-[#142B45] shadow-xs transition-colors hover:border-[#142B45] hover:bg-[#142B45] hover:text-white cursor-pointer"
                >
                  {showAllItems
                    ? "Show Fewer Products"
                    : `Show All ${filteredProducts.length} Products Here`}
                </button>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#196B48]"
                >
                  <span>View Dedicated Products Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      <PriceInquiryModal
        target={inquiryTarget}
        onClose={() => setInquiryTarget(null)}
        onAddToQuoteForm={onAddProductToQuote}
      />
    </section>
  );
}
