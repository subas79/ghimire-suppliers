import React, { Suspense } from "react";
import { HomePageClient } from "@/components/HomePageClient";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    name: siteConfig.company.name,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    areaServed: {
      "@type": "Country",
      name: "Nepal",
    },
    knowsAbout: [
      "Hotel supplies Nepal",
      "Restaurant supplies Nepal",
      "Wholesale restaurant supplies",
      "Café supplies Nepal",
      "Hotel cleaning supplies",
      "Food packaging wholesale Nepal",
      "Restaurant wholesale supplier Nepal",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#F7F9FA]" />}>
        <HomePageClient />
      </Suspense>
    </>
  );
}
