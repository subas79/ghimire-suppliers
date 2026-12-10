"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { navigationLinks } from "@/data/catalog";
import { BrandLogo } from "@/components/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const isProductsRoute = pathname?.startsWith("/products");

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E1E8EF] shadow-sm"
          : "bg-white border-b border-[#E1E8EF]"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#21865B]"
          aria-label="Ghimire Suppliers Home"
        >
          <BrandLogo variant="dark" />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-7"
          aria-label="Main navigation"
        >
          {navigationLinks.map((item) => {
            const active =
              (item.href === "/products" && isProductsRoute) ||
              (item.href === "/" && pathname === "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-[#21865B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#21865B] rounded-sm ${
                  active ? "text-[#21865B] font-semibold" : "text-[#202B36]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#21865B] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#196B48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B45]"
          >
            <span>Request a Wholesale Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#E1E8EF] bg-white p-2.5 text-[#142B45] transition-colors hover:bg-[#F7F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21865B]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#E1E8EF] bg-white px-4 pb-6 pt-4 shadow-lg"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navigationLinks.map((item) => {
              const active =
                (item.href === "/products" && isProductsRoute) ||
                (item.href === "/" && pathname === "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#F7F9FA] hover:text-[#21865B] ${
                    active ? "bg-[#F7F9FA] text-[#21865B]" : "text-[#202B36]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#E1E8EF] pt-4">
            <Link
              href="/#contact"
              onClick={handleNavClick}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#21865B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#196B48]"
            >
              <span>Request a Wholesale Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
