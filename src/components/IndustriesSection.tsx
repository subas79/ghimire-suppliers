import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { industriesServed } from "@/data/catalog";

interface IndustriesSectionProps {
  onSelectIndustry?: (industryTitle: string) => void;
}

export function IndustriesSection({ onSelectIndustry }: IndustriesSectionProps) {
  return (
    <section
      id="industries"
      className="bg-[#F7F9FA] py-16 sm:py-20 lg:py-24 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
              Industries We Serve
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl lg:text-4xl">
              Supporting Every Part of the Hospitality Industry
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#52606D] sm:text-base">
            Tailored wholesale supply coordination for foodservice, lodging,
            beverage, and event businesses across Nepal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesServed.map((industry) => (
            <article
              key={industry.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E1E8EF] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#142B45]/25 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="inline-flex w-fit rounded-md bg-[#F7F9FA] border border-[#E1E8EF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#21865B]">
                  {industry.supplyFocus}
                </span>

                <h3 className="mt-3 font-display text-xl font-bold text-[#142B45]">
                  {industry.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#52606D]">
                  {industry.description}
                </p>

                <div className="mt-auto pt-5">
                  <a
                    href="#contact"
                    onClick={() => onSelectIndustry?.(industry.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] transition-colors hover:text-[#21865B]"
                  >
                    <span>Request Supply Quote</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
