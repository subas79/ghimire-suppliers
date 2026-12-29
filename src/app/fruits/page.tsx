import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { VeggiesSection } from "@/components/VeggiesSection";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Fresh Fruits & Mandi Rates | ${siteConfig.company.name}`,
  description:
    "Browse fresh graded fruits with wholesale mandi rates for hotels, restaurants, cafés, and catering businesses in Nepal.",
  alternates: {
    canonical: "/fruits",
  },
};

export default function FruitsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F7F9FA]">
        <div className="border-b border-[#E1E8EF] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-[#52606D]"
            >
              <Link href="/" className="hover:text-[#142B45]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-semibold text-[#142B45]">
                Fruits &amp; Mandi Rates
              </span>
            </nav>
          </div>
        </div>

        <VeggiesSection
          showAllByDefault
          isStandalonePage
          filterCategory="Fruits (Graded)"
          sectionId="fruits"
          kicker="Fresh Fruits • Mandi Rates"
          heading="Fresh Fruits & Wholesale Rates"
        />
      </main>
      <Footer />
    </>
  );
}

