"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { buildPhoneUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { businessTypeOptions, productCategories } from "@/data/catalog";

interface ContactSectionProps {
  productsRequired: string;
  onProductsRequiredChange: (value: string) => void;
  businessType: string;
  onBusinessTypeChange: (value: string) => void;
}

interface QuoteFormFields {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  message: string;
}

type ErrorKey = keyof QuoteFormFields | "businessType" | "productsRequired";
type FormErrors = Partial<Record<ErrorKey, string>>;

const initialFields: QuoteFormFields = {
  fullName: "",
  businessName: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactSection({
  productsRequired,
  onProductsRequiredChange,
  businessType,
  onBusinessTypeChange,
}: ContactSectionProps) {
  const [fields, setFields] = useState<QuoteFormFields>(initialFields);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedQuoteText, setSubmittedQuoteText] = useState<string | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (field: keyof QuoteFormFields, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleBusinessTypeChange = (value: string) => {
    onBusinessTypeChange(value);
    if (errors.businessType) {
      setErrors((prev) => ({ ...prev, businessType: undefined }));
    }
  };

  const handleProductsChange = (value: string) => {
    onProductsRequiredChange(value);
    if (errors.productsRequired) {
      setErrors((prev) => ({ ...prev, productsRequired: undefined }));
    }
  };

  const toggleCategoryChip = (categoryTitle: string) => {
    const currentList = productsRequired
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const exists = currentList.some(
      (item) => item.toLowerCase() === categoryTitle.toLowerCase()
    );

    const nextList = exists
      ? currentList.filter(
          (item) => item.toLowerCase() !== categoryTitle.toLowerCase()
        )
      : [...currentList, categoryTitle];

    handleProductsChange(nextList.join(", "));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!fields.fullName.trim() || fields.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!fields.businessName.trim() || fields.businessName.trim().length < 2) {
      nextErrors.businessName = "Please enter your business or property name.";
    }
    if (!businessType.trim()) {
      nextErrors.businessType = "Please select your business type.";
    }

    const phoneDigits = fields.phone.replace(/\D/g, "");
    if (!fields.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }

    if (fields.email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(fields.email.trim())) {
        nextErrors.email = "Please enter a valid email address or leave blank.";
      }
    }

    if (!productsRequired.trim()) {
      nextErrors.productsRequired =
        "Please list the product categories or items you require.";
    }

    return nextErrors;
  };

  const buildQuoteSummary = (): string => {
    const lines = [
      `Wholesale Quote Request — ${siteConfig.company.name}`,
      `Full Name: ${fields.fullName.trim()}`,
      `Business Name: ${fields.businessName.trim()}`,
      `Business Type: ${businessType.trim()}`,
      `Phone Number: ${fields.phone.trim()}`,
    ];

    if (fields.email.trim()) {
      lines.push(`Email Address: ${fields.email.trim()}`);
    }

    lines.push(`Products Required: ${productsRequired.trim()}`);

    if (fields.message.trim()) {
      lines.push(`Additional Details: ${fields.message.trim()}`);
    }

    return lines.join("\n");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedQuoteText(null);
      return;
    }

    const summary = buildQuoteSummary();
    setErrors({});
    setSubmittedQuoteText(summary);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedQuoteText) return;
    try {
      await navigator.clipboard.writeText(submittedQuoteText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFields(initialFields);
    onBusinessTypeChange("");
    onProductsRequiredChange("");
    setErrors({});
    setSubmittedQuoteText(null);
    setCopied(false);
  };

  const directWhatsappHref = buildWhatsAppUrl(
    siteConfig.contact.defaultWhatsappMessage
  );
  const directPhoneHref = buildPhoneUrl();

  const submittedWhatsappHref = submittedQuoteText
    ? buildWhatsAppUrl(submittedQuoteText)
    : directWhatsappHref;

  const hasErrorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#21865B]">
              Wholesale Inquiries & Quotations
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#142B45] sm:text-3xl">
              {siteConfig.company.name}
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-[#21865B]">
              {siteConfig.company.descriptor}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#52606D]">
              Share your required product list, estimated order frequency, and
              business details. Our wholesale team will prepare a tailored
              quotation for your operation.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#E1E8EF] bg-[#F7F9FA] p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E1E8EF] text-[#142B45]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                    Phone
                  </p>
                  {directPhoneHref ? (
                    <a
                      href={directPhoneHref}
                      className="mt-0.5 block text-sm font-semibold text-[#142B45] hover:text-[#21865B]"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold text-[#142B45]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E1E8EF] text-[#21865B]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#142B45]">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E1E8EF] text-[#142B45]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                    Email
                  </p>
                  {siteConfig.contact.emailHref ? (
                    <a
                      href={siteConfig.contact.emailHref}
                      className="mt-0.5 block text-sm font-semibold text-[#142B45] hover:text-[#21865B]"
                    >
                      {siteConfig.contact.emailDisplay}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold text-[#142B45]">
                      {siteConfig.contact.emailDisplay}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-[#E1E8EF] text-[#F29A38]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#142B45]">
                    {siteConfig.contact.locationDisplay}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E1E8EF] pt-4">
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#142B45] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E1F33]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F29A38]" aria-hidden="true" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E1E8EF] bg-[#F7F9FA] p-6 sm:p-8 shadow-xs">
              <h3 className="font-display text-xl font-bold text-[#142B45]">
                Request a Wholesale Quote
              </h3>
              <p className="mt-1.5 text-sm text-[#52606D]">
                Complete the inquiry form below. Once validated, you can send
                your formatted requirement list directly via WhatsApp.
              </p>

              {hasErrorCount > 0 && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Please review the highlighted fields below before submitting
                    your wholesale quote request.
                  </span>
                </div>
              )}

              {submittedQuoteText && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#21865B]/30 bg-emerald-50/70 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#21865B]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h4 className="font-display text-base font-bold text-[#142B45]">
                        Quote Request Prepared Successfully
                      </h4>
                      <p className="mt-1 text-sm text-[#202B36]">
                        Your wholesale quotation summary is ready. Since this is
                        a static website, send your pre-filled inquiry directly
                        to our WhatsApp desk or copy it below.
                      </p>

                      <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#E1E8EF] bg-white p-3.5 text-xs leading-relaxed text-[#202B36]">
                        {submittedQuoteText}
                      </pre>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={submittedWhatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#21865B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#196B48]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Send Quote via WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#E1E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:bg-[#F7F9FA] cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4 text-[#21865B]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Summary</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#52606D] hover:text-[#142B45] cursor-pointer"
                        >
                          New Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#142B45]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fields.fullName}
                      onChange={(e) =>
                        handleFieldChange("fullName", e.target.value)
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "fullName-error" : undefined
                      }
                      placeholder="e.g., Ramesh Adhikari"
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? "border-red-400 focus:ring-red-200"
                          : "border-[#E1E8EF] focus:border-[#21865B] focus:ring-[#21865B]/20"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-sm font-semibold text-[#142B45]"
                    >
                      Business Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={fields.businessName}
                      onChange={(e) =>
                        handleFieldChange("businessName", e.target.value)
                      }
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={
                        errors.businessName ? "businessName-error" : undefined
                      }
                      placeholder="e.g., Annapurna Courtyard Hotel"
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.businessName
                          ? "border-red-400 focus:ring-red-200"
                          : "border-[#E1E8EF] focus:border-[#21865B] focus:ring-[#21865B]/20"
                      }`}
                    />
                    {errors.businessName && (
                      <p
                        id="businessName-error"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-sm font-semibold text-[#142B45]"
                    >
                      Business Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="businessType"
                      name="businessType"
                      required
                      value={businessType}
                      onChange={(e) => handleBusinessTypeChange(e.target.value)}
                      aria-invalid={Boolean(errors.businessType)}
                      aria-describedby={
                        errors.businessType ? "businessType-error" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202B36] focus:outline-none focus:ring-2 ${
                        errors.businessType
                          ? "border-red-400 focus:ring-red-200"
                          : "border-[#E1E8EF] focus:border-[#21865B] focus:ring-[#21865B]/20"
                      }`}
                    >
                      <option value="">Select business type</option>
                      {businessTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p
                        id="businessType-error"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.businessType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#142B45]"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={fields.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      placeholder="e.g., +977 98XXXXXXXX"
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "border-red-400 focus:ring-red-200"
                          : "border-[#E1E8EF] focus:border-[#21865B] focus:ring-[#21865B]/20"
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#142B45]"
                  >
                    Email Address{" "}
                    <span className="font-normal text-[#52606D]">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={fields.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="procurement@yourbusiness.com"
                    className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-400 focus:ring-red-200"
                        : "border-[#E1E8EF] focus:border-[#21865B] focus:ring-[#21865B]/20"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="productsRequired"
                    className="block text-sm font-semibold text-[#142B45]"
                  >
                    Products Required <span className="text-red-600">*</span>
                  </label>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {productCategories.map((cat) => {
                      const active = productsRequired
                        .toLowerCase()
                        .includes(cat.title.toLowerCase());
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleCategoryChip(cat.title)}
                          className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "border-[#21865B] bg-[#21865B] text-white"
                              : "border-[#E1E8EF] bg-white text-[#52606D] hover:border-[#142B45]/30 hover:text-[#142B45]"
                          }`}
                        >
                          {cat.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    id="productsRequired"
                    name="productsRequired"
                    type="text"
                    required
                    value={productsRequired}
                    onChange={(e) => handleProductsChange(e.target.value)}
                    aria-invalid={Boolean(errors.productsRequired)}
                    aria-describedby={
                      errors.productsRequired
                        ? "productsRequired-error"
                        : undefined
                    }
                    placeholder="Select categories above or list items (e.g., Floor cleaners, paper cups, cooking oil)"
                    className={`mt-2.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.productsRequired
                        ? "border-red-400 focus:ring-red-200"
                        : "border-[#E1E8EF] focus:border-[#21865B] focus:ring-[#21865B]/20"
                    }`}
                  />
                  {errors.productsRequired && (
                    <p
                      id="productsRequired-error"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.productsRequired}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#142B45]"
                  >
                    Message{" "}
                    <span className="font-normal text-[#52606D]">
                      (quantities, delivery city, or schedule)
                    </span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={fields.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    placeholder="Share approximate monthly quantities, delivery location in Nepal, or specific product requirements..."
                    className="mt-1.5 block w-full rounded-lg border border-[#E1E8EF] bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#21865B] focus:outline-none focus:ring-2 focus:ring-[#21865B]/20"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#21865B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#196B48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B45] cursor-pointer sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Request Wholesale Quote</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
