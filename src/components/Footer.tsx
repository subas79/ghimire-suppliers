import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navigationLinks, productCategories } from "@/data/catalog";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#0E1F33] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Ghimire Suppliers Home">
              <BrandLogo variant="light" showDescriptor />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.company.shortDescription}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-slate-200 transition-colors hover:border-[#21865B] hover:bg-[#21865B] hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/veggies"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Veggies &amp; Mandi Rates
                </Link>
              </li>
              <li>
                <Link
                  href="/fruits"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Fruits &amp; Mandi Rates
                </Link>
              </li>
              <li>
                <Link
                  href="/#product-list"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Product List
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Product Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
              {productCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products?category=${category.id}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {category.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A38]"
                  aria-hidden="true"
                />
                <span>Phone: {siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#21865B]"
                  aria-hidden="true"
                />
                <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A38]"
                  aria-hidden="true"
                />
                <span>Email: {siteConfig.contact.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A38]"
                  aria-hidden="true"
                />
                <span>Location: {siteConfig.contact.locationDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {siteConfig.company.copyrightYear} {siteConfig.company.name}. All
            Rights Reserved.
          </p>
          <p>
            {siteConfig.company.descriptor} • {siteConfig.company.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

