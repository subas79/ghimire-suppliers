"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  FileSpreadsheet,
  MessageCircle,
  Phone,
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
  siteConfig,
} from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  PriceInquiryModal,
  type InquiryTarget,
} from "@/components/PriceInquiryModal";

export function ProductsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category") ?? "all";
  const isValidInitialCategory =
    initialCategoryParam === "all" ||
    productCategories.some((cat) => cat.id === initialCategoryParam);

  const [selectedCategory, setSelectedCategory] = useState(
    isValidInitialCategory ? initialCategoryParam : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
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
    const query = searchQuery.trim().toLowerCase();
    return allProducts
      .filter((item) => {
        const matchesCat =
          selectedCategory === "all" || item.categoryId === selectedCategory;
        if (!matchesCat) return false;
        if (!query) return true;

        const catTitle = categoryMap.get(item.categoryId)?.title ?? "";
        return (
          item.name.toLowerCase().includes(query) ||
          item.subgroup.toLowerCase().includes(query) ||
          (item.note?.toLowerCase().includes(query) ?? false) ||
          catTitle.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => (a.price ? 0 : 1) - (b.price ? 0 : 1));
  }, [allProducts, selectedCategory, searchQuery, categoryMap]);

  const activeCategoryObj =
    selectedCategory === "all"
      ? null
      : productCategories.find((c) => c.id === selectedCategory) ?? null;

  const handleOpenInquiry = (item: ProductItem) => {
    setInquiryTarget({
      productName: item.name,
      categoryTitle: categoryMap.get(item.categoryId)?.title,
    });
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F7F9FA]">
        <section className="bg-[#142B45] text-white border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-slate-300"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span className="text-white">Products</span>
            </nav>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#F29A38]">
                  B2B Wholesale Product Catalog
                </p>
                <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {activeCategoryObj
                    ? activeCategoryObj.title
                    : "All Wholesale Hospitality Products"}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeCategoryObj
                    ? activeCategoryObj.overview
                    : "Explore our complete range of sarsafai, khadhyanna, frozen & dairy, hardy vegetables, bar supplies, packaging, and hotel essentials. Wholesale pricing is shared directly upon inquiry via WhatsApp or phone."}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={downloadAllProductsExcel}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
                >
                  <FileSpreadsheet className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
                  <span>Export Excel</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.contact.defaultWhatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#196B48]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Price Desk</span>
                </a>
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <Phone className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
                    <span>Direct Call</span>
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <span>Request Bulk Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col gap-5 rounded-2xl border border-[#E1E8EF] bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold text-[#142B45]">
                  Showing {filteredProducts.length} of {productDirectory.length}{" "}
                  products
                </p>
                <p className="text-xs text-[#52606D]">
                  No public price tags • Click WhatsApp or Call on any item for
                  today&apos;s wholesale rate
                </p>
              </div>

              <div className="w-full md:w-80">
                <label htmlFor="products-page-search" className="sr-only">
                  Search products
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]"
                    aria-hidden="true"
                  />
                  <input
                    id="products-page-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Basmati, Jeera, Harpic, Cheese, Potato..."
                    className="block w-full rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] py-2.5 pl-10 pr-9 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#21865B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#21865B]/20"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#52606D] hover:text-[#142B45] cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div
              className="flex flex-wrap gap-2 border-t border-[#E1E8EF] pt-4"
              role="tablist"
              aria-label="Filter products by category"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${selectedCategory === "all"
                    ? "border-[#142B45] bg-[#142B45] text-white"
                    : "border-[#E1E8EF] bg-[#F7F9FA] text-[#202B36] hover:border-[#142B45]/35"
                  }`}
              >
                All Categories ({productDirectory.length})
              </button>

              {productCategories.map((cat) => {
                const count = categoryCounts.get(cat.id) ?? 0;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${active
                        ? "border-[#21865B] bg-[#21865B] text-white"
                        : "border-[#E1E8EF] bg-[#F7F9FA] text-[#202B36] hover:border-[#21865B]/45 hover:text-[#142B45]"
                      }`}
                  >
                    {cat.shortLabel} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#E1E8EF] bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-[#142B45]">
                No matching products found for &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#52606D]">
                We can arrange custom wholesale items on request. Contact our
                team directly on WhatsApp or reset your filters.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    buildProductInquiryMessage(
                      searchQuery.trim() || "Custom hospitality supplies"
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#196B48]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="rounded-lg border border-[#E1E8EF] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B45] hover:bg-[#F7F9FA] cursor-pointer"
                >
                  Show All Products
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((item) => {
                const catInfo = categoryMap.get(item.categoryId);
                const whatsappHref = buildWhatsAppUrl(
                  buildProductInquiryMessage(
                    item.price ? `${item.name} (${item.price})` : item.name,
                    catInfo?.title
                  )
                );

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E1E8EF] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#142B45]/25 hover:shadow-lg"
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

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex rounded-md bg-[#F7F9FA] border border-[#E1E8EF] px-2 py-0.5 text-[11px] font-semibold text-[#21865B]">
                          {catInfo?.shortLabel}
                        </span>
                        <span className="text-[11px] font-medium text-[#52606D]">
                          {item.subgroup}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-base font-bold text-[#142B45] leading-snug">
                        <Link
                          href={`/products/${item.id}`}
                          className="hover:text-[#21865B] transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h2>

                      {item.note && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#52606D]">
                          {item.note}
                        </p>
                      )}

                      <div className="mt-auto pt-4">
                        <div className="flex items-center gap-2 border-t border-[#E1E8EF] pt-3.5">
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#21865B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#196B48]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {item.price ? "Order on WhatsApp" : "Inquire Price"}
                            </span>
                          </a>

                          {phoneHref ? (
                            <a
                              href={phoneHref}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-3 py-2 text-xs font-semibold text-[#142B45] transition-colors hover:border-[#142B45]/30 hover:bg-white"
                              title="Direct Call for Price"
                            >
                              <Phone
                                className="h-3.5 w-3.5 text-[#F29A38]"
                                aria-hidden="true"
                              />
                              <span>Call</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenInquiry(item)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-3 py-2 text-xs font-semibold text-[#142B45] transition-colors hover:border-[#142B45]/30 hover:bg-white cursor-pointer"
                              title="Direct Call & Price Inquiry"
                            >
                              <Phone
                                className="h-3.5 w-3.5 text-[#F29A38]"
                                aria-hidden="true"
                              />
                              <span>Call</span>
                            </button>
                          )}
                        </div>

                        <Link
                          href={`/products/${item.id}`}
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#142B45] hover:text-[#21865B]"
                        >
                          <span>View Product Details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />

      <PriceInquiryModal
        target={inquiryTarget}
        onClose={() => setInquiryTarget(null)}
        onAddToQuoteForm={(productName) => {
          router.push(`/?product=${encodeURIComponent(productName)}#contact`);
        }}
      />
    </>
  );
}

