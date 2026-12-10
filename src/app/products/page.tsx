import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/ProductsPageClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Wholesale Products | ${siteConfig.company.name}`,
  description:
    "Browse our full B2B wholesale product catalog for hotels, restaurants, cafés, bakeries, and catering businesses in Nepal. Inquire pricing directly on WhatsApp or phone.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F9FA]" />}>
      <ProductsPageClient />
    </Suspense>
  );
}

