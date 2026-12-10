"use client";

import React, { useEffect } from "react";
import { ArrowRight, MessageCircle, Phone, X } from "lucide-react";
import {
  buildPhoneUrl,
  buildProductInquiryMessage,
  buildWhatsAppUrl,
  siteConfig,
} from "@/config/site";

export interface InquiryTarget {
  productName: string;
  categoryTitle?: string;
}

interface PriceInquiryModalProps {
  target: InquiryTarget | null;
  onClose: () => void;
  onAddToQuoteForm: (productName: string) => void;
}

export function PriceInquiryModal({
  target,
  onClose,
  onAddToQuoteForm,
}: PriceInquiryModalProps) {
  useEffect(() => {
    if (!target) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [target, onClose]);

  if (!target) return null;

  const whatsappUrl = buildWhatsAppUrl(
    buildProductInquiryMessage(target.productName, target.categoryTitle)
  );
  const phoneHref = buildPhoneUrl();

  const handleUseQuoteForm = () => {
    onAddToQuoteForm(target.productName);
    onClose();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B45]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="price-inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#E1E8EF] bg-white p-6 sm:p-7 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close price inquiry dialog"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E8EF] bg-white text-[#142B45] transition-colors hover:bg-[#F7F9FA] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
          Wholesale Price Inquiry
        </p>
        <h3
          id="price-inquiry-modal-title"
          className="mt-1.5 pr-8 font-display text-xl font-bold text-[#142B45]"
        >
          {target.productName}
        </h3>
        {target.categoryTitle && (
          <p className="mt-1 text-xs font-medium text-[#52606D]">
            Category: {target.categoryTitle}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-[#52606D]">
          We provide business-focused wholesale rates based on your order
          quantity and delivery schedule. Contact us directly via WhatsApp or
          phone to check current pricing.
        </p>

        <div className="mt-5 space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#21865B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#196B48]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Inquire Price on WhatsApp</span>
          </a>

          {phoneHref ? (
            <a
              href={phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#142B45] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E1F33]"
            >
              <Phone className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
              <span>Direct Call: {siteConfig.contact.phoneDisplay}</span>
            </a>
          ) : (
            <div className="rounded-lg border border-[#E1E8EF] bg-[#F7F9FA] px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                <Phone className="h-3.5 w-3.5 text-[#142B45]" aria-hidden="true" />
                <span>Direct Call Desk</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#142B45]">
                Phone: {siteConfig.contact.phoneDisplay}
              </p>
              <p className="mt-0.5 text-xs text-[#52606D]">
                WhatsApp: {siteConfig.contact.whatsappDisplay}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleUseQuoteForm}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E1E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:bg-[#F7F9FA] cursor-pointer"
          >
            <span>Add to Quote Form Below</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

