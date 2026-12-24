/**
 * Site constants and the registry of hand-written pages. Data-driven pages
 * (use cases, industries, comparisons, blog posts) live in src/content and are
 * merged in src/lib/routes.ts, which feeds the sitemap, footer and llms-full.txt.
 */
export const SITE = "https://telleo.ai";
export const SITE_NAME = "Telleo";
export const COMPANY = "Vidyayatan Technologies LLP";
export const TAGLINE = "AI voice agents that call, qualify and book, in Hindi, English, Hinglish and regional Indian languages.";

/** A live AI agent answers this number (same line as vacademy.io's test drive). */
export const TEST_LINE = "+918035614126";
export const TEST_LINE_DISPLAY = "+91 80356 14126";
export const WHATSAPP_NUMBER = "919993336616";
export const WHATSAPP_DISPLAY = "+91 99933 36616";
/** Mailbox must exist before launch — see README. */
/** Always render inside a mailto: link. Cloudflare rewrites bare emails in the HTML, which breaks React hydration. */
export const SALES_EMAIL = "hello@telleo.ai";
/** Booking page for "Book a demo". Empty = every CTA goes to the /demo/ form. */
export const BOOKING_URL = "";
export const bookHref = () => BOOKING_URL || "/demo/";

/**
 * Telleo self sign-up (PRODUCT_FACTS §12): the Telleo-branded host of the dashboard. `mode` is how the
 * visitor will use Telleo (the setup screen then skips that question); `buy` is an app plan id
 * (content/pricing.ts buyKey): sign up, then that plan's checkout, with no free trial.
 */
export const SIGNUP_URL = "https://telleo.vacademy.io/signup/start";
export const signupHref = (opts: { mode?: "dashboard" | "api"; buy?: string; source?: string } = {}) => {
  const q = new URLSearchParams({ product: "telleo" });
  if (opts.mode) q.set("mode", opts.mode);
  if (opts.buy) q.set("buy", opts.buy);
  q.set("source", opts.source ?? "website");
  return `${SIGNUP_URL}?${q.toString()}`;
};
export const whatsappHref = (text = "Hi, I'd like to see a Telleo demo.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** VoomSales: our own sales CRM (same team). Telleo points full-CRM needs here. */
export const VOOMSALES_URL = "https://www.voomsales.com/";
export const voomsalesHref = (placement: string) =>
  `${VOOMSALES_URL}?utm_source=telleo.ai&utm_medium=referral&utm_campaign=${encodeURIComponent(placement)}`;

export const PRIVACY_URL = "https://vacademy.io/privacy-policy";
export const TERMS_URL = "https://vacademy.io/terms-of-service";

export type PageGroup = "product" | "resource" | "company";

export interface SitePage {
  path: string;
  /** Short label for nav/footer. */
  label: string;
  /** <title> without the site suffix. */
  title: string;
  description: string;
  group: PageGroup;
}

export const PAGES: SitePage[] = [
  // Product
  { path: "/ai-telecaller/", label: "AI telecaller", group: "product", title: "AI Telecaller: Call Every Lead in 60 Seconds", description: "An AI telecaller that calls new leads in about a minute, in Hindi, English and 10 more languages, qualifies them and books meetings. ₹4 a minute." },
  { path: "/ai-voice-agents/", label: "AI voice agents", group: "product", title: "AI Voice Agents for Outbound and Inbound Calls", description: "Telleo's AI voice agents call new leads in about a minute, answer inbound calls, qualify, book meetings and hand hot leads to your team in Hindi and English." },
  { path: "/agent-builder/", label: "Agent builder", group: "product", title: "No-Code AI Calling Agent Builder", description: "Build an AI calling agent without code: opening line, script, questions, outcomes, voice and handoff. Draft it from a brief and improve it from real calls." },
  { path: "/automations/", label: "Automations & actions", group: "product", title: "AI Call Automations: Booking, WhatsApp, Transfers", description: "After the AI call: meetings booked, WhatsApp and email sent, hot leads assigned, unanswered calls retried and callback requests flagged for your team." },
  { path: "/call-intelligence/", label: "Call intelligence", group: "product", title: "Call Intelligence: AI Analysis of Every Sales Call", description: "Transcripts, summaries, objections, sentiment, talk ratio, coaching tips and rep scores for AI calls and your team's recorded calls. Free on AI calls." },
  { path: "/call-quality-monitoring/", label: "Call health & QA", group: "product", title: "AI Call Quality Monitoring with Per-Call Health", description: "Every Telleo AI call gets a green, amber or red health verdict with the reason: silences, missed answers, voicemail, failed transfers, slow replies." },
  { path: "/voices-and-languages/", label: "Voices & languages", group: "product", title: "Hindi & Regional AI Voice Agent: 80+ Voices, 12 Languages", description: "Telleo speaks Hindi, English, Hinglish and 9 regional Indian languages with 80+ male and female voices across 7 speech engines, with correct Hindi grammar and honorifics." },
  { path: "/engine-v2/", label: "What's new: Engine v2", group: "product", title: "Telleo Engine v2: Faster, More Natural AI Calls", description: "Telleo Engine v2 is live: natural turn-taking in Hindi and Hinglish, faster replies, vendor failover, no repeated lines, 30-second billing and an AI calling API." },
  { path: "/how-it-works/", label: "How it works", group: "product", title: "How Telleo AI Calling Works, Step by Step", description: "From lead to booked meeting: how a Telleo call is triggered, how the agent listens and speaks, how outcomes are decided and what your team sees after every call." },
  { path: "/pricing/", label: "Pricing", group: "product", title: "AI Calling Pricing in India: ₹4 per Minute", description: "Telleo pricing: Dashboard plans from ₹5,000 a year, or the API plan at ₹10,000 a year with one AI calling agent, then ₹4 a minute. Need a full CRM? See VoomSales." },
  { path: "/call-recordings/", label: "Real call recordings", group: "product", title: "AI Call Recordings: Real Calls in Hindi & English", description: "Listen to real Telleo AI calls in Hindi, Hinglish and English: lead qualification, objections, a mid-call language switch and booked demos, with synced transcripts." },
  { path: "/try-ai-call/", label: "Try a live AI call", group: "product", title: "Try a Free AI Call in Hindi, Tamil, Telugu & More", description: "Hear a Telleo AI admission counsellor on your own phone in 60 seconds. Type your institute's name, pick English, Hindi, Hinglish, Tamil, Telugu, Bengali or more, and call." },
  // Resources
  { path: "/use-cases/", label: "Use cases", group: "resource", title: "AI Calling Use Cases: Qualification to Reminders", description: "Nine phone jobs for Telleo's AI agents: qualification, 60-second callbacks, booking, reminders, reactivation, surveys, reception, confirmations, follow-ups." },
  { path: "/industries/", label: "Industries", group: "resource", title: "AI Calling Agents by Industry", description: "How Telleo's AI voice agents work for education, real estate, healthcare, lending, insurance, e-commerce, automotive, travel and recruitment teams in India." },
  { path: "/compare/", label: "Compare", group: "resource", title: "Compare Telleo: Telecallers, IVR, Ringg, Vomyra", description: "Honest comparisons of Telleo with human telecalling teams, IVR and robocalls, other Indian voice AI platforms and building your own agent on a developer platform." },
  { path: "/blog/", label: "Blog", group: "resource", title: "The Telleo Blog: Voice AI Guides for Indian Teams", description: "Practical guides on AI calling for Indian sales and support teams: costs, scripts, compliance, speed to lead, Hinglish voice quality and how to evaluate vendors." },
  { path: "/faq/", label: "FAQ", group: "resource", title: "Telleo FAQ: AI Calling Questions Answered", description: "Straight answers on how Telleo AI calls sound, languages, pricing, telephony, DLT, transfers, WhatsApp, data, setup time and what the agent will not do." },
  { path: "/research/", label: "Research", group: "resource", title: "Telleo Research: Data on AI Voice Calling", description: "Downloadable research on AI voice calling in India: call-quality data from 14,442 Hindi calls, plus vendor landscapes, capability matrices and pricing." },
  { path: "/research/voice-ai-platform-landscape-2026/", label: "Voice AI landscape 2026", group: "resource", title: "Voice AI Platform Landscape 2026: 37 Vendors", description: "37 AI calling platforms from India and abroad scored on 14 capabilities, from Hinglish to CRM and WhatsApp follow-up. Sourced map, matrix and free CSV." },
  { path: "/research/what-makes-ai-calls-sound-natural-2026/", label: "What makes AI calls sound natural", group: "resource", title: "What Makes AI Calls Sound Natural: 14,442 Calls", description: "We checked 14,442 Hindi and Hinglish AI calls for repeats, stray words and silences. What confused callers, what we fixed, what didn’t change, and the free data." },
  { path: "/security/", label: "Security & compliance", group: "resource", title: "Security, Privacy and Calling Compliance", description: "How Telleo handles call recordings, transcripts and lead data, who can see what, DLT registration, calling windows, consent and what we do not claim." },
  { path: "/customers/university-admissions/", label: "Customer story: university admissions", group: "resource", title: "1.5 Lakh+ AI Admission Calls in Weeks for a University", description: "A university in India has made 1.5 lakh+ admission calls with Telleo's AI agents in a few weeks, with more on the way. How it works and the controls behind it." },
  // Company
  { path: "/about/", label: "About", group: "company", title: "About Telleo", description: "Telleo is AI voice calling from the team behind Vacademy, proven on admissions calls for education institutes and now open to any Indian business." },
  { path: "/demo/", label: "Book a demo", group: "company", title: "Book a Telleo Demo", description: "Book a 20-minute Telleo demo. Hear a live AI call in Hindi, English, Hinglish or a regional language, see the dashboard, and get a plan for your first agent. Or call our test line now." },
];

export const byGroup = (g: PageGroup) => PAGES.filter((p) => p.group === g);
export const findPage = (path: string) => PAGES.find((p) => p.path === path);
