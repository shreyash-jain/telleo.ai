/**
 * Public price list. All prices exclude 18% GST.
 *
 * Telleo is used two ways, Dashboard or API (docs/PRODUCT_FACTS.md §12), at one price, from the commercial proposal
 * (owner, 2026-12-24): ₹10,000 a year (₹5,000 setup + ₹5,000 for one AI calling agent), then ₹4 a minute
 * from prepaid credits in 30-second pulses; Enterprise is custom pricing. `buyKey` is a plan's id in the app;
 * these plans have none (sales-led setup).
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

/** Plan fee per year, Dashboard or API (owner, 2026-12-24): ₹5,000 setup + ₹5,000 for one AI calling agent. */
export const API_ANNUAL_FEE = 10000;
/** AI calling rate per minute, in rupees, from prepaid credits in 30-second pulses. */
export const API_RATE_PER_MIN = 4;
/** Virtual number, per number per month, in rupees. */
export const VIRTUAL_NUMBER_PER_MONTH = 250;

export const DASHBOARD_PLAN: Plan = {
  key: "dashboard",
  name: "Dashboard",
  price: "₹10,000",
  cadence: "a year",
  rate: "₹4/min",
  rateNote: "Prepaid credits · 30-second pulses",
  blurb: "The Telleo dashboard for your team: upload leads, call them and see every call, transcript and outcome in one place.",
  features: [
    "Setup & onboarding (₹5,000)",
    "One AI calling agent configured (₹5,000)",
    "Telleo drafts your first agent from a few questions",
    "Upload leads and call them in batches",
    "Calls on our lines, no SIMs or dialers",
    "Outcome, transcript and recording on every call",
    "Prepaid credits, top up any time",
  ],
  cta: "Talk to sales",
  highlight: true,
  footnote: "Annual plan + per minute · virtual number ₹250/month",
};

export const API_PLAN: Plan = {
  key: "api",
  name: "API",
  price: "₹10,000",
  cadence: "a year",
  rate: "₹4/min",
  rateNote: "Prepaid credits · 30-second pulses",
  blurb: "Add AI calling to your own CRM, ERP, app or website. One AI calling agent and the API set up with you, then only the minutes you use.",
  features: [
    "API setup & integration (₹5,000)",
    "One AI calling agent configured (₹5,000)",
    "API keys and signed webhooks",
    "Single calls or batches of up to 1,000",
    "Calls on our lines, no SIMs or dialers",
    "Outcome, transcript and recording link on every call",
    "Free test mode before you go live",
    "Prepaid credits, top up any time",
  ],
  cta: "Talk to sales",
  highlight: true,
  footnote: "Annual plan + per minute · virtual number ₹250/month",
};

export const ENTERPRISE_PLAN: Plan = {
  key: "enterprise",
  name: "Enterprise",
  price: "Custom",
  cadence: "",
  rate: "On request",
  rateNote: "Per-minute volume pricing for large or multi-team calling",
  blurb: "High-volume or multi-team calling on a dedicated line, with more agents and custom workflows.",
  features: [
    "Everything in Dashboard or API",
    "More AI calling agents and custom workflows",
    "Dedicated AI calling line and caller ID",
    "Volume pricing, agreed with our team",
  ],
  cta: "Contact us",
};

export const PLANS: Plan[] = [DASHBOARD_PLAN, API_PLAN, ENTERPRISE_PLAN];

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

/** The plans shown on each tab: the same price, used from the dashboard or the API. */
export const TRACK_PLANS: Record<Track, Plan[]> = {
  dashboard: [DASHBOARD_PLAN, ENTERPRISE_PLAN],
  api: [API_PLAN, ENTERPRISE_PLAN],
};

/** The free trial every sign-up gets, dashboard or API (PRODUCT_FACTS §12). */
export const FREE_TRIAL = "7-day free trial with 50 credits, about 10 minutes of AI calling";

export const PRICING_NOTES = [
  "All prices exclude 18% GST.",
  "Dashboard or API, the price is the same: ₹10,000 a year (₹5,000 setup + ₹5,000 for one AI calling agent), then ₹4 a minute of AI calling from prepaid credits. More agents, custom workflows and Enterprise volumes are priced with our team.",
  "Calls are billed in 30-second pulses of conversation at the per-minute rate, so a 20-second call costs half a minute. Unanswered calls cost nothing.",
  "A virtual number is ₹250 a month per number.",
  "DLT / PE registration, required for commercial calling in India, is ₹5,900 a year, charged at actuals.",
  "Rates are for our standard voices. A few premium voice engines are priced differently; we confirm the rate before you pick one.",
  "AI call analysis is included on AI calls. Analysis of your team's human calls is billed per minute of recording.",
];
