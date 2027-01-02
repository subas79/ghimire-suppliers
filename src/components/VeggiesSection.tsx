"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileSpreadsheet,
  MessageCircle,
  Phone,
  Search,
  Sprout,
  X,
} from "lucide-react";
import { downloadAllProductsExcel } from "@/utils/exportExcel";
import initialVeggiesData from "@/data/veggies-rates.json";
import {
  buildPhoneUrl,
  buildProductInquiryMessage,
  buildWhatsAppUrl,
} from "@/config/site";

export interface VeggieItem {
  id: number;
  name: string;
  category: string;
  rate: number;
  image: string;
  inStock: boolean;
}

interface VeggiesSectionProps {
  showAllByDefault?: boolean;
  isStandalonePage?: boolean;
  filterCategory?: string;
  sectionId?: string;
  kicker?: string;
  heading?: string;
  standaloneHref?: string;
  standaloneLabel?: string;
}

interface StoreApiProduct {
  id: number;
  name?: string;
  is_in_stock?: boolean;
  prices?: {
    price?: string;
    currency_minor_unit?: number;
  };
  categories?: Array<{ name?: string }>;
  images?: Array<{ src?: string; thumbnail?: string }>;
}

const INITIAL_HOME_COUNT = 12;

function decodeHtml(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&#8211;/g, "–")
    .replace(/&#038;/g, "&")
    .trim();
}

export function VeggiesSection({
  showAllByDefault = false,
  isStandalonePage = false,
  filterCategory,
  sectionId = "veggies",
  kicker = "Daily Mandi Rates",
  heading = "Fresh Veggies, Fruits & Mandi Rates",
  standaloneHref = "/veggies",
  standaloneLabel = "Open Veggies Page",
}: VeggiesSectionProps) {
  const [items, setItems] = useState<VeggieItem[]>(
    initialVeggiesData as VeggieItem[]
  );
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(showAllByDefault);

  const phoneHref = buildPhoneUrl();

  // Attempt silent live refresh from public Agro Unicorn Store API;
  // falls back seamlessly to bundled veggies-rates.json if CORS is blocked.
  useEffect(() => {
    let cancelled = false;
    async function refreshRates() {
      try {
        const responses = await Promise.all([
          fetch(
            "https://agrounicorn.com/wp-json/wc/store/v1/products?per_page=100&page=1"
          ),
          fetch(
            "https://agrounicorn.com/wp-json/wc/store/v1/products?per_page=100&page=2"
          ),
        ]);
        if (!responses[0].ok || !responses[1].ok) return;
        const pages = (await Promise.all(
          responses.map((r) => r.json())
        )) as StoreApiProduct[][];
        const merged: VeggieItem[] = pages.flat().map((p) => {
          const minor = p.prices?.currency_minor_unit ?? 2;
          const raw = p.prices?.price ?? "0";
          const parsed = /^\d+$/.test(raw)
            ? Math.round(Number(raw) / 10 ** minor)
            : 0;
          const firstCat = p.categories?.[0]?.name
            ? decodeHtml(p.categories[0].name)
            : "Organic & Specialty";
          const firstImg =
            p.images?.[0]?.src || p.images?.[0]?.thumbnail || "";
          return {
            id: p.id,
            name: decodeHtml(p.name ?? ""),
            category: firstCat,
            rate: parsed,
            image: firstImg,
            inStock: Boolean(p.is_in_stock ?? true),
          };
        });
        if (!cancelled && merged.length > 0) {
          setItems(merged);
        }
      } catch {
        // Keep bundled snapshot silently
      }
    }
    refreshRates();
    return () => {
      cancelled = true;
    };
  }, []);

  const scopedItems = useMemo(() => {
    if (!filterCategory) return items;
    return items.filter((item) => item.category === filterCategory);
  }, [items, filterCategory]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of scopedItems) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [scopedItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopedItems.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [scopedItems, selectedCategory, searchQuery]);

  const isUnfilteredAll =
    selectedCategory === "all" && searchQuery.trim() === "";
  const visibleItems =
    isUnfilteredAll && !showAll
      ? filteredItems.slice(0, INITIAL_HOME_COUNT)
      : filteredItems;

  return (
    <section
      id={sectionId}
      className="bg-white py-16 sm:py-20 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#21865B]/25 bg-[#21865B]/8 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#21865B]">
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{kicker}</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52606D] sm:text-base">
              Browse {scopedItems.length} fresh items with wholesale mandi
              rates. Order directly via WhatsApp or phone.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-72">
              <label htmlFor="veggies-search" className="sr-only">
                Search veggies and fruits
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]"
                  aria-hidden="true"
                />
                <input
                  id="veggies-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Potato, Tomato, Mushroom..."
                  className="block w-full rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] py-2.5 pl-10 pr-9 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#21865B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#21865B]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear veggies search"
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

            {!isStandalonePage && (
              <Link
                href={standaloneHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#142B45] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E1F33]"
              >
                <span>{standaloneLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {!filterCategory && (
          <div
            className="mt-7 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter veggies by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => {
                setSelectedCategory("all");
                if (!showAllByDefault) setShowAll(false);
              }}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "border-[#142B45] bg-[#142B45] text-white"
                  : "border-[#E1E8EF] bg-[#F7F9FA] text-[#202B36] hover:border-[#142B45]/35"
              }`}
            >
              All Items ({scopedItems.length})
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-[#21865B] bg-[#21865B] text-white"
                      : "border-[#E1E8EF] bg-[#F7F9FA] text-[#202B36] hover:border-[#21865B]/45 hover:text-[#142B45]"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              );
            })}
          </div>
        )}

        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E1E8EF] bg-[#F7F9FA] p-8 text-center">
            <p className="font-display text-base font-bold text-[#142B45]">
              No matching veggies found for &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 rounded-lg border border-[#E1E8EF] bg-white px-4 py-2 text-sm font-semibold text-[#142B45] hover:bg-[#F7F9FA] cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleItems.map((item) => {
                const whatsappHref = buildWhatsAppUrl(
                  buildProductInquiryMessage(
                    `${item.name} (Rs. ${item.rate})`,
                    item.category
                  )
                );

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E1E8EF] bg-[#F7F9FA] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#142B45]/25 hover:bg-white hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-[#52606D]">
                          Fresh Produce
                        </div>
                      )}
                      <span className="absolute right-3 top-3 rounded-lg border border-yellow-400 bg-yellow-300 px-2.5 py-1 font-display text-xs font-extrabold text-[#142B45] shadow-sm">
                        Rs. {item.rate}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <span className="inline-flex w-fit rounded-md bg-white border border-[#E1E8EF] px-2 py-0.5 text-[11px] font-semibold text-[#21865B]">
                        {item.category}
                      </span>

                      <h3 className="mt-2 font-display text-sm font-bold text-[#142B45] leading-snug">
                        {item.name}
                      </h3>

                      <div className="mt-auto pt-3.5">
                        <div className="flex items-center gap-2 border-t border-[#E1E8EF] pt-3">
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#21865B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#196B48]"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Order on WhatsApp</span>
                          </a>

                          {phoneHref && (
                            <a
                              href={phoneHref}
                              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E1E8EF] bg-white px-2.5 py-2 text-xs font-semibold text-[#142B45] transition-colors hover:border-[#142B45]/30"
                              title="Direct Call"
                            >
                              <Phone
                                className="h-3.5 w-3.5 text-[#F29A38]"
                                aria-hidden="true"
                              />
                              <span>Call</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {isUnfilteredAll && filteredItems.length > INITIAL_HOME_COUNT && (
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#142B45]/25 bg-white px-5 py-3 text-sm font-semibold text-[#142B45] shadow-xs transition-colors hover:border-[#142B45] hover:bg-[#142B45] hover:text-white cursor-pointer"
                >
                  {showAll
                    ? "Show Fewer Veggies"
                    : `Show All ${filteredItems.length} Veggies & Rates`}
                </button>

                <button
              type="button"
              onClick={downloadAllProductsExcel}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#142B45]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:border-[#142B45] hover:bg-[#142B45] hover:text-white cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#21865B]" aria-hidden="true" />
              <span>Export Excel</span>
            </button>

            {!isStandalonePage && (
                  <Link
                    href={standaloneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#196B48]"
                  >
                    <span>{standaloneLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

