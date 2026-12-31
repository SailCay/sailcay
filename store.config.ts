/**
 * SailCay Open — demo site configuration.
 *
 * This open-source edition is frontend-only. Brand, contact and media settings
 * live here; the full SailCay template adds D1/R2, admin, RFQ persistence
 * and Cloudflare Email notifications.
 */
const storeConfig = {
  site: {
    /**
     * Placeholder origin used when SITE_URL is not set at build time.
     * Set SITE_URL in the build environment or edit this to your own domain.
     */
    url: "https://example.com",
    defaultLocale: "en",
  },
  brand: {
    name: "SailCay",
    tagline:
      "Reliable OEM/ODM manufacturing partner for global buyers — factory-direct pricing, strict quality control and on-time delivery.",
    contactEmail: "contact@sailcay.com",
    supportHours: "Mon–Sat, 9:00–18:00 (GMT+8)",
    /** Demo / template placeholders. Replace with real details before launch. */
    phone: "+86 21 5550 0100",
    /**
     * WhatsApp contact. Accepts a phone number with country code in any
     * format (e.g. "+86 138 0000 0000") or a full https://wa.me/... link.
     * Leave empty to hide every WhatsApp entry point on the site.
     */
    whatsapp: "https://wa.me/8619531306698?s=p",
    address: "No. 188 Sample Road, Pudong, Shanghai, China",
    social: {
      instagram: "https://www.instagram.com/sailcay",
      facebook: "https://www.facebook.com/sailcay",
      tiktok: "https://www.tiktok.com/@sailcay",
      twitter: "https://x.com/sailcay",
      youtube: "https://www.youtube.com/@sailcay",
    },
  },
  media: {
    publicBaseUrl: "",
  },
  features: {
    blog: true,
  },
} as const;

export default storeConfig;
