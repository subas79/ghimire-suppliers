"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { productCategories, type ProductCategory } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/config/site";

interface ProductCategoriesSectionProps {
  onSelectCategoryForQuote: (categoryTitle: string) => void;
}

export function ProductCategoriesSection({
  onSelectCategoryForQuote,
}: ProductCategoriesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(
    null
  );

  useEffect(() => {
    if (!activeCategory) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCategory(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCategory]);

  const handleRequestCategoryQuote = (category: ProductCategory) => {
    setActiveCategory(null);
    onSelectCategoryForQuote(category.title);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="products"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
            Product Categories
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl lg:text-4xl">
            Complete Supply Solutions for Your Business
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52606D] sm:text-lg">
            From everyday essentials to specialized hospitality products, we help
            simplify your purchasing process.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E1E8EF] bg-[#F7F9FA] transition-all duration-200 hover:-translate-y-1 hover:border-[#142B45]/25 hover:bg-white hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-[#142B45] leading-snug">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                  {category.shortDescription}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#E1E8EF] pt-4 text-xs text-[#202B36]">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#21865B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] transition-colors group-hover:text-[#21865B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21865B] rounded-sm cursor-pointer"
                  >
                    <span>Explore Category</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B45]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          onClick={() => setActiveCategory(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E1E8EF] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              aria-label="Close category details"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#142B45] shadow-sm border border-[#E1E8EF] transition-colors hover:bg-[#F7F9FA] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative h-56 md:h-auto md:min-h-[320px] md:col-span-5 bg-[#F7F9FA]">
                <Image
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  fill
                  sizes="(min-width: 768px) 320px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 md:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
                  Wholesale Category
                </p>
                <h3
                  id="category-modal-title"
                  className="mt-1.5 font-display text-xl font-bold text-[#142B45]"
                >
                  {activeCategory.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52606D]">
                  {activeCategory.overview}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#142B45]">
                    Supplied Product Lines
                  </p>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeCategory.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-[#202B36]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#21865B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#E1E8EF] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                    Commonly Sourced By
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeCategory.idealFor.map((sector) => (
                      <span
                        key={sector}
                        className="rounded-md bg-[#F7F9FA] border border-[#E1E8EF] px-2.5 py-1 text-xs font-medium text-[#142B45]"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleRequestCategoryQuote(activeCategory)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#21865B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#196B48] cursor-pointer"
                  >
                    <span>Request Quote for Category</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Ghimire Suppliers, I would like a wholesale quote for ${activeCategory.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E1E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:bg-[#F7F9FA]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#21865B]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
