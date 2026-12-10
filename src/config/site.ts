export interface SocialLink {
  label: string;
  href: string;
  platform: "facebook" | "instagram" | "linkedin";
}

export const siteConfig = {
  company: {
    name: "Ghimire Suppliers",
    legalName: "Ghimire Suppliers",
    tagline: "Everything Your Business Needs.",
    descriptor: "Hotel | Restaurant | Café Supplies",
    shortDescription:
      "A B2B wholesale and distribution partner helping hotels, restaurants, cafés, bakeries, caterers, and cloud kitchens across Nepal simplify daily procurement.",
    copyrightYear: 2026,
  },
  seo: {
    title: "Ghimire Suppliers | Hotel, Restaurant & Café Supplies in Nepal",
    description:
      "Your trusted wholesale supply partner for hotels, restaurants, cafés and hospitality businesses in Nepal. Explore cleaning, packaging, grocery and hospitality essentials.",
    keywords: [
      "Hotel supplies Nepal",
      "Restaurant supplies Nepal",
      "Wholesale restaurant supplies",
      "Café supplies Nepal",
      "Hotel cleaning supplies",
      "Food packaging wholesale Nepal",
      "Restaurant wholesale supplier Nepal",
    ],
    siteUrl: "https://ghimiresuppliers.com.np",
    locale: "en_NP",
  },
  contact: {
    phoneDisplay: "[ADD PHONE NUMBER]",
    phoneHref: "",
    whatsappDisplay: "[ADD WHATSAPP NUMBER]",
    /**
     * Enter digits only with country code (for example: "9779800000000")
     * when deploying live. Leave empty or keep placeholder while unconfigured.
     */
    whatsappNumber: "",
    defaultWhatsappMessage:
      "Hello Ghimire Suppliers, I would like to request a wholesale quotation for our hospitality business.",
    emailDisplay: "[ADD BUSINESS EMAIL]",
    emailHref: "",
    locationDisplay: "[ADD BUSINESS ADDRESS], Nepal",
    businessHours: "Sunday – Friday: Wholesale Desk Open",
  },
  socialLinks: [
    {
      label: "Facebook",
      href: "#contact",
      platform: "facebook",
    },
    {
      label: "Instagram",
      href: "#contact",
      platform: "instagram",
    },
    {
      label: "LinkedIn",
      href: "#contact",
      platform: "linkedin",
    },
  ] satisfies SocialLink[],
} as const;

/**
 * Builds a WhatsApp click-to-chat URL using the configured WhatsApp number.
 * Falls back to a share/send text URL when no specific number is configured yet
 * so the interactive WhatsApp CTA remains functional out of the box.
 */
export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);

  if (digitsOnly.length >= 7) {
    return `https://wa.me/${digitsOnly}?text=${encodedMessage}`;
  }

  return `https://api.whatsapp.com/send?text=${encodedMessage}`;
}

/**
 * Returns a `tel:` link if a valid phone number has been configured in
 * `phoneHref` or `phoneDisplay`, or `null` while placeholders are active.
 */
export function buildPhoneUrl(): string | null {
  if (siteConfig.contact.phoneHref.trim()) {
    return siteConfig.contact.phoneHref.trim();
  }

  const digitsOnly = siteConfig.contact.phoneDisplay.replace(/\D/g, "");
  if (digitsOnly.length >= 7) {
    return `tel:+${digitsOnly}`;
  }

  return null;
}

export function buildProductInquiryMessage(
  productName: string,
  categoryTitle?: string
): string {
  if (categoryTitle) {
    return `Hello Ghimire Suppliers, I would like to inquire about the wholesale price for "${productName}" (${categoryTitle}).`;
  }
  return `Hello Ghimire Suppliers, I would like to inquire about the wholesale price for "${productName}".`;
}

