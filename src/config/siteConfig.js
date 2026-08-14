// =========================================================
// I PANEL LLC — SITE CONFIGURATION
// Single source of truth for business info used across the site.
// Replace ADD_* placeholders with real business details before launch.
// =========================================================

export const siteConfig = {
  businessName: "I Panel LLC",
  shortName: "I Panel",
  tagline: "Panels & accessories, delivered locally in Portland, Oregon.",

  location: {
    city: "Portland",
    state: "Oregon",
    stateAbbr: "OR",
    // Exact street address intentionally omitted until provided by the business.
    displayLocation: "Portland, Oregon",
  },

  contact: {
    phone: "ADD_PHONE_HERE",
    email: "ADD_EMAIL_HERE",
  },

  social: {
    facebook: "https://web.facebook.com/people/Ipanel-LLC/61588071447617/",
    // Add additional verified social links here as they become available.
  },

  hours: {
    // Placeholder — replace with real business hours.
    weekdays: "ADD_HOURS_HERE",
  },

  delivery: {
    headline: "Zero Freight. Local Delivery.",
    summary:
      "I Panel LLC focuses on convenient local delivery within its supported Portland, Oregon service area.",
  },

  seo: {
    defaultTitle: "I Panel LLC — Panels & Accessories in Portland, Oregon",
    defaultDescription:
      "I Panel LLC sells panels and accessories with local delivery in Portland, Oregon. Shop panels, browse local projects, and schedule a delivery window.",
    siteUrl: "https://www.ipanelllc.com", // Placeholder — update once the domain is live on Hostinger.
  },

  currency: {
    code: "USD",
    symbol: "$",
  },
};

export default siteConfig;
