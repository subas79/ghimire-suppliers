import React from "react";
import { Building2, CheckCircle2, Truck } from "lucide-react";

const positioningPoints = [
  "Consolidate cleaning, packaging, paper, grocery, and amenity orders with one partner",
  "Dedicated wholesale quotation support tailored to your daily operational volume",
  "Consistent sourcing and coordinated delivery schedules for hospitality teams",
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#F7F9FA] py-16 sm:py-20 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
              About Ghimire Suppliers
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl">
              Your One-Stop Procurement Partner for Hospitality Operations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52606D]">
              Ghimire Suppliers is a B2B wholesale and distribution company in
              Nepal built specifically around the day-to-day purchasing needs of
              hotels, restaurants, cafés, bakeries, resorts, catering companies,
              and cloud kitchens. Instead of coordinating separate orders across
              fragmented vendors, your procurement team can source essential
              operational categories through a single dependable supplier.
            </p>

            <ul className="mt-6 space-y-3">
              {positioningPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#202B36]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#21865B]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E1E8EF] bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 border-b border-[#E1E8EF] pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142B45] text-white">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#142B45]">
                    Built for B2B Reliability
                  </h3>
                  <p className="text-xs font-medium text-[#52606D]">
                    Wholesale Distribution Across Hospitality Categories
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-[#F7F9FA] p-4 border border-[#E1E8EF]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#21865B]">
                    Core Commitment
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#202B36]">
                    Reliable sourcing, transparent wholesale quotations, and
                    long-term supplier relationships that keep your kitchen,
                    housekeeping, and service counters stocked.
                  </p>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-[#142B45] p-4 text-white">
                  <Truck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F29A38]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Scheduled Business Supply
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                      Share your recurring or bulk product list and receive a
                      custom wholesale quotation prepared for your property.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

