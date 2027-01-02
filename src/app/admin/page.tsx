import React from "react";
import type { Metadata } from "next";
import { AdminPageClient } from "@/components/AdminPageClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Admin | ${siteConfig.company.name}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminPageClient />;
}

