/**
 * Public price list. All prices exclude 18% GST.
 *
 * Telleo is sold two ways (docs/PRODUCT_FACTS.md §12). These are the API plans: a one-time setup fee,
 * then ₹3.99 a minute; Enterprise ₹3.49 a minute (owner, 2026-11-30). The Dashboard plans are Evalezy's, kept in the platform database and
 * read live (lib/productOffer.ts). `buyKey` is a plan's id in the app; the API plan has none (sales-led setup).
 */
export type Track = "dashboard" | "api";

export interface Plan {
  key: string;
  /** Plan id in the app for "Buy"; none = no Buy button (Enterprise). */
  buyKey?: string;
  name: string;
  price: string;
  cadence: string;
  rate: string;
  rateNote: string;
  blurb: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  footnote?: string;
}

/** API pricing (owner, 2026-11-30): a one-time setup fee, then pay as you go per minute. */
export const API_SETUP_FEE = 5000;
/** API rate per minute of AI calling, in rupees. */
export const API_RATE_PER_MIN = 3.99;
/** Enterprise (volume) rate per minute, in rupees. */
export const ENTERPRISE_RATE_PER_MIN = 3.49;

export const PLANS: Plan[] = [
  {
    key: "api",
    name: "API",
    price: "₹5,000",
    cadence: "one-time setup",
    rate: "₹3.99/min",
    rateNote: "Pay as you go · no monthly minimum",
    blurb: "Place AI calls from your own CRM, app or website. Pay once to set up, then only for the minutes you use.",
    features: [
      "API keys and signed webhooks",
      "Single calls or batches of up to 1,000",
      "Telephony included, no SIMs or dialers",
      "Outcome, transcript and recording link on every call",
      "Free test mode before you go live",
      "Pay-as-you-go balance, top up any time",
    ],
    cta: "Talk to sales",
    highlight: true,
    footnote: "Setup + per minute",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    rate: "₹3.49/min",
    rateNote: "Volume rate for large or multi-team calling",
    blurb: "High-volume or multi-team calling on a dedicated line.",
    features: [
      "Everything in API",
      "Dedicated AI calling line and caller ID",
      "₹3.49 a minute volume rate",
      "Agents built with our team",
    ],
    cta: "Contact us",
  },
];

export const TRACKS: { key: Track; label: string; blurb: string }[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    blurb: "Telleo drafts your first agent; upload leads, call them and see every call in the dashboard.",
  },
  {
    key: "api",
    label: "API only",
    blurb: "Place calls from your own software with an API key. No dashboard needed.",
  },
];

/** The API plans: the published price list above. */
export const API_PLANS = PLANS;

/** The free trial every sign-up gets, dashboard or API (PRODUCT_FACTS §12). */
export const FREE_TRIAL = "7-day free trial with 50 credits, about 10 minutes of AI calling";

export const PRICING_NOTES = [
  "All prices exclude 18% GST.",
  "API: a one-time setup fee of ₹5,000, then ₹3.99 a minute, pay as you go. Enterprise volumes: ₹3.49 a minute.",
  "Calls are billed in 30-second pulses of conversation at the per-minute rate, so a 20-second call costs half a minute. Unanswered calls cost nothing.",
  "DLT / PE registration, required for commercial calling in India, is ₹5,900 a year, charged at actuals.",
  "Rates are for our standard voices. A few premium voice engines are priced differently; we confirm the rate before you pick one.",
  "AI call analysis is included on AI calls. Analysis of your team's human calls is billed per minute of recording.",
];
