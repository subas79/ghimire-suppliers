import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgePercent, Layers, ShieldCheck } from "lucide-react";

const trustHighlights = [
  {
    label: "Wholesale Pricing",
    icon: BadgePercent,
  },
  {
    label: "Multiple Product Categories",
    icon: Layers,
  },
  {
    label: "Reliable Business Supply",
    icon: ShieldCheck,
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#21865B]/20 bg-[#21865B]/8 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#142B45]">
              <span
                className="h-2 w-2 rounded-full bg-[#F29A38]"
                aria-hidden="true"
              />
              <span>Hotel | Restaurant | Café Supplies — Nepal</span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#142B45] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Everything Your Business Needs. From One Reliable Supplier.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52606D] sm:text-lg">
              Your trusted wholesale partner for hotels, restaurants, cafés and
              hospitality businesses across Nepal. Get quality products,
              competitive wholesale pricing and reliable supply—all from one
              place.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B45] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0E1F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B45]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#21865B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#196B48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21865B]"
              >
                <span>Request a Quote</span>
              </a>
            </div>

            <div className="mt-10 border-t border-[#E1E8EF] pt-7">
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {trustHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className="flex items-center gap-3 text-sm font-semibold text-[#142B45]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F9FA] border border-[#E1E8EF] text-[#21865B]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E1E8EF] bg-[#F7F9FA] shadow-md">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/hero-hospitality-supply.jpg"
                  alt="Organized hospitality wholesale supplies including food packaging, cleaning essentials, tissue paper, and kitchen containers"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="border-t border-[#E1E8EF] bg-white px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#21865B]">
                      B2B Wholesale Distribution
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#142B45]">
                      Consolidated multi-category supply for Nepalese hospitality
                    </p>
                  </div>
                  <a
                    href="#how-it-works"
                    className="text-xs font-semibold text-[#142B45] underline decoration-[#F29A38] decoration-2 underline-offset-4 hover:text-[#21865B]"
                  >
                    See Ordering Process
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
