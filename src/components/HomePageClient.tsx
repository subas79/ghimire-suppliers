"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProductCategoriesSection } from "@/components/ProductCategoriesSection";
import { ProductDirectorySection } from "@/components/ProductDirectorySection";
import { VeggiesSection } from "@/components/VeggiesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { businessTypeOptions } from "@/data/catalog";

function mapIndustryToBusinessType(industryTitle: string): string {
  const match = businessTypeOptions.find((opt) =>
    industryTitle.toLowerCase().includes(opt.toLowerCase().split(" ")[0])
  );
  return match ?? "";
}

export function HomePageClient() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";

  const [productsRequired, setProductsRequired] = useState(initialProduct);
  const [businessType, setBusinessType] = useState("");
  const [directoryCategoryFilter, setDirectoryCategoryFilter] = useState("all");

  const handleAddProductToQuote = (itemName: string) => {
    setProductsRequired((prev) => {
      const existing = prev.trim();
      if (!existing) return itemName;
      if (existing.toLowerCase().includes(itemName.toLowerCase())) {
        return prev;
      }
      return `${existing}, ${itemName}`;
    });
  };

  const handleSelectIndustryForQuote = (industryTitle: string) => {
    const mapped = mapIndustryToBusinessType(industryTitle);
    if (mapped) {
      setBusinessType(mapped);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#142B45] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProductCategoriesSection
          onSelectCategoryForQuote={handleAddProductToQuote}
        />
        <ProductDirectorySection
          selectedCategoryFilter={directoryCategoryFilter}
          onCategoryFilterChange={setDirectoryCategoryFilter}
          onAddProductToQuote={handleAddProductToQuote}
          selectedQuoteProducts={productsRequired}
        />
        <VeggiesSection />
        <VeggiesSection
          filterCategory="Fruits (Graded)"
          sectionId="fruits"
          kicker="Fresh Fruits • Mandi Rates"
          heading="Fresh Fruits & Wholesale Rates"
          standaloneHref="/fruits"
          standaloneLabel="Open Fruits Page"
        />
        <IndustriesSection
          onSelectIndustry={handleSelectIndustryForQuote}
        />
        <WhyChooseSection />
        <HowItWorksSection />
        <CtaBannerSection />
        <ContactSection
          productsRequired={productsRequired}
          onProductsRequiredChange={setProductsRequired}
          businessType={businessType}
          onBusinessTypeChange={setBusinessType}
        />
      </main>
      <Footer />
    </>
  );
}
