"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { ProductCategory, ProductItem } from "@/data/catalog";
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

interface ProductDetailClientProps {
  product: ProductItem;
  category: ProductCategory;
  relatedProducts: ProductItem[];
}

export function ProductDetailClient({
  product,
  category,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const [inquiryTarget, setInquiryTarget] = useState<InquiryTarget | null>(
    null
  );

  const phoneHref = buildPhoneUrl();
  const whatsappHref = buildWhatsAppUrl(
    buildProductInquiryMessage(product.name, category.title)
  );

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F7F9FA]">
        <div className="border-b border-[#E1E8EF] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#52606D]"
            >
              <Link href="/" className="hover:text-[#142B45]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/products" className="hover:text-[#142B45]">
                Products
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link
                href={`/products?category=${category.id}`}
                className="hover:text-[#142B45]"
              >
                {category.shortLabel}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-semibold text-[#142B45]">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#E1E8EF] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 shadow-xs">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E1E8EF] bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/products?category=${category.id}`}
                  className="inline-flex rounded-md border border-[#E1E8EF] bg-[#F7F9FA] px-3 py-1 text-xs font-semibold text-[#21865B] hover:border-[#21865B]/40"
                >
                  {category.title}
                </Link>
                <span className="inline-flex rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-[#52606D]">
                  {product.subgroup}
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#142B45] sm:text-3xl">
                {product.name}
              </h1>

              {product.price && (
                <span className="mt-3 inline-flex w-fit rounded-lg border border-yellow-400 bg-yellow-300 px-3 py-1.5 font-display text-lg font-extrabold text-[#142B45] shadow-xs">
                  {product.price}
                </span>
              )}

              <p className="mt-3 text-base leading-relaxed text-[#52606D]">
                {product.note
                  ? `${product.note}. Supplied in wholesale business quantities for hospitality operations across Nepal.`
                  : `Reliable wholesale supply of ${product.name} tailored for hotels, restaurants, cafés, bakeries, caterers, and cloud kitchens across Nepal.`}
              </p>

              <div className="mt-6 rounded-xl border border-[#21865B]/20 bg-[#F7F9FA] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#21865B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#142B45]">
                      {product.price
                        ? "Wholesale Rate & Direct Inquiry"
                        : "Wholesale Price on Direct Inquiry"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#52606D]">
                      {product.price
                        ? "Prices may vary depending on market rates, season, quality and availability; please contact Ghimire Suppliers for the latest updated prices before ordering."
                        : "We do not list public online prices. Reach us on WhatsApp or direct call to receive current wholesale pricing based on your required quantity and delivery schedule."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#21865B] px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#196B48]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Inquire Price on WhatsApp</span>
                </a>

                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#142B45] px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0E1F33]"
                  >
                    <Phone className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
                    <span>Direct Call: {siteConfig.contact.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setInquiryTarget({
                        productName: product.name,
                        categoryTitle: category.title,
                      })
                    }
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#142B45] px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0E1F33] cursor-pointer"
                  >
                    <Phone className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
                    <span>Direct Call Desk</span>
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E1E8EF] pt-4">
                <Link
                  href={`/?product=${encodeURIComponent(product.name)}#contact`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] hover:text-[#21865B]"
                >
                  <span>Add to Bulk Quote Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={`/products?category=${category.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52606D] hover:text-[#142B45]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to {category.shortLabel}</span>
                </Link>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-14">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[#142B45] sm:text-2xl">
                  More in {category.title}
                </h2>
                <Link
                  href={`/products?category=${category.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#21865B] hover:text-[#196B48]"
                >
                  <span>View All</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((rel) => (
                  <article
                    key={rel.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E1E8EF] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <Link
                      href={`/products/${rel.id}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 block"
                    >
                      <Image
                        src={rel.image}
                        alt={rel.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[11px] font-medium text-[#52606D]">
                        {rel.subgroup}
                      </span>
                      <h3 className="mt-1 font-display text-sm font-bold text-[#142B45]">
                        <Link
                          href={`/products/${rel.id}`}
                          className="hover:text-[#21865B]"
                        >
                          {rel.name}
                        </Link>
                      </h3>
                      <div className="mt-auto pt-3">
                        <a
                          href={buildWhatsAppUrl(
                            buildProductInquiryMessage(rel.name, category.title)
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#21865B] hover:text-[#196B48]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inquire Price</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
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

