import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { VeggiesSection } from "@/components/VeggiesSection";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Fresh Veggies & Mandi Rates | ${siteConfig.company.name}`,
  description:
    "Browse fresh vegetables, fruits, leafy herbs, mushrooms, and specialty produce with wholesale mandi rates for hotels and restaurants in Nepal.",
  alternates: {
    canonical: "/veggies",
  },
};

export default function VeggiesPage() {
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
                Veggies &amp; Mandi Rates
              </span>
            </nav>
          </div>
        </div>

        <VeggiesSection showAllByDefault isStandalonePage />
      </main>
      <Footer />
    </>
  );
}

