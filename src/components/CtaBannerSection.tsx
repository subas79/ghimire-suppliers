import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function CtaBannerSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <section className="bg-[#142B45] py-16 sm:py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 bg-[#0E1F33]/60 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F29A38]">
              <span
                className="h-2 w-2 rounded-full bg-[#F29A38]"
                aria-hidden="true"
              />
              Wholesale Inquiry Desk
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Looking for a Reliable Supply Partner?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Let us simplify your purchasing process. Share your product
              requirements and receive a wholesale quotation for your business.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#21865B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#196B48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

