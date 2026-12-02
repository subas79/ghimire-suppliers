import React from "react";
import { processSteps } from "@/data/catalog";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F7F9FA] py-16 sm:py-20 lg:py-24 border-b border-[#E1E8EF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl lg:text-4xl">
            Simple Four-Step Wholesale Ordering
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52606D]">
            Requesting wholesale quotations and scheduling regular business
            deliveries is straightforward from first inquiry to dispatch.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-xl border border-[#E1E8EF] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#142B45]/25 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#21865B] font-display text-sm font-bold text-white">
                  {item.step}
                </span>
                {idx < processSteps.length - 1 && (
                  <span
                    className="hidden lg:block h-px flex-1 ml-4 bg-[#E1E8EF]"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-[#142B45]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#52606D]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

