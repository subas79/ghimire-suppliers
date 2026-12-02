import React from "react";
import {
  BadgePercent,
  ClipboardList,
  Handshake,
  Layers,
  PackageCheck,
  SlidersHorizontal,
} from "lucide-react";
import { whyChooseBenefits, type BenefitItem } from "@/data/catalog";

const iconMap: Record<BenefitItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Layers,
  BadgePercent,
  PackageCheck,
  ClipboardList,
  Handshake,
  SlidersHorizontal,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
            Why Choose Ghimire Suppliers?
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl lg:text-4xl">
            A Smarter Way to Manage Your Business Supplies
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52606D]">
            Designed for hospitality owners, chefs, and procurement managers who
            value consistency, responsive service, and clear wholesale pricing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseBenefits.map((benefit, index) => {
            const Icon = iconMap[benefit.iconName];
            return (
              <div
                key={benefit.id}
                className="flex flex-col rounded-xl border border-[#E1E8EF] bg-[#F7F9FA] p-6 sm:p-7 transition-all duration-200 hover:border-[#21865B]/35 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#142B45] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-[#52606D]/70">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#142B45]">
                  {benefit.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#52606D]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

