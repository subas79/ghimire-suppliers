import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategoryById,
  getProductById,
  productDirectory,
} from "@/data/catalog";
import { siteConfig } from "@/config/site";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return productDirectory.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: `Product Not Found | ${siteConfig.company.name}`,
    };
  }

  const category = getCategoryById(product.categoryId);

  return {
    title: `${product.name} | ${siteConfig.company.name}`,
    description: `Wholesale supply of ${product.name}${
      category ? ` (${category.title})` : ""
    } for hotels, restaurants, and hospitality businesses in Nepal. Contact us via WhatsApp or phone for wholesale pricing.`,
    openGraph: {
      title: `${product.name} | ${siteConfig.company.name}`,
      description: `Request wholesale pricing for ${product.name} via WhatsApp or phone.`,
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: product.imageAlt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.categoryId);
  if (!category) {
    notFound();
  }

  const relatedProducts = productDirectory
    .filter(
      (item) => item.categoryId === product.categoryId && item.id !== product.id
    )
    .slice(0, 4);

  return (
    <ProductDetailClient
      product={product}
      category={category}
      relatedProducts={relatedProducts}
    />
  );
}

