import { Check as CheckIcon, Minus } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { PricingCards } from "@/components/Pricing";
import { RoiCalculator } from "@/components/RoiCalculator";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/pricing/");

const EXAMPLES = [
  {
    t: "A small team trying AI calling",
    s: "1,000 new leads a month · 55% answer · 2 minutes each = 1,100 minutes",
    rows: [
      ["Monthly cost", "1,100 × ₹3.99 = ₹4,389/month"],
      ["First year", "₹5,000 setup + 12 × ₹4,389 = ₹57,668"],
    ],
    v: "About ₹4.39 per lead called, with no monthly minimum.",
  },
  {
    t: "A growing sales or admissions desk",
    s: "3,000 leads a month · 55% answer · 2 minutes each = 3,300 minutes",
    rows: [
      ["Monthly cost", "3,300 × ₹3.99 = ₹13,167/month"],
      ["First year", "₹5,000 setup + 12 × ₹13,167 = ₹1,63,004"],
    ],
    v: "Every lead called within a minute, for about ₹4.39 a lead. At Enterprise volumes the rate drops to ₹3.49.",
  },
  {
    t: "A seasonal business",
    s: "8,000 minutes a month for 4 peak months, almost nothing for the other 8",
    rows: [
      ["Peak months", "8,000 × ₹3.99 = ₹31,920/month"],
      ["Quiet months", "No calls, no charge"],
      ["First year", "₹5,000 setup + 4 × ₹31,920 = ₹1,32,680"],
    ],
    v: "With no monthly minimum, quiet months cost nothing.",
  },
];

const INCLUDED: [string, boolean, string][] = [
  ["Telephony (calls on Telleo's lines)", true, "Included in the per-minute rate"],
  ["AI agents: speech, language model, voices", true, "Included in the per-minute rate"],
  ["API setup (API keys, webhooks, test mode)", false, "₹5,000 one-time"],
  ["Transcripts and end-of-call analysis on AI calls", true, "Included"],
  ["Call health verdict on every AI call", true, "Included"],
  ["Call recordings (when switched on)", true, "Included"],
  ["Analysis of your team's human calls", false, "Billed per minute of recording"],
  ["DLT / PE registration", false, "₹5,900 a year, at actuals"],
  ["WhatsApp template messages", false, "Charged by your WhatsApp provider / Meta"],
  ["GST", false, "18% on all prices"],
];

const FAQS = [
  { q: "Is there a free trial?", a: "Yes. Every sign-up starts with a 7-day free trial with 50 credits, about 10 minutes of AI calling, on the dashboard or the API. You don't pay to start." },
  { q: "What is the difference between Dashboard and API pricing?", a: "Dashboard plans include the Telleo dashboard: Telleo drafts your first agent from a few questions, and you upload leads, call them and see every call there. Each plan comes with a set number of credits and users for a year. The API is for calling from your own software with an API key, through a REST API and signed webhooks: a one-time ₹5,000 setup fee, then ₹3.99 a minute, pay as you go." },
  { q: "What does API calling cost per minute?", a: "₹3.99 a minute of connected conversation, pay as you go, with no monthly minimum. Enterprise volumes get ₹3.49 a minute; talk to us." },
  { q: "How are minutes counted?", a: "In 30-second pulses of connected conversation: a 40-second call bills as one minute, a 20-second call as half a minute. Calls that aren't answered cost nothing. Workflow calls are retried after your gap; re-run a campaign to call its unanswered leads again." },
  { q: "What does the ₹5,000 API setup cover?", a: "Getting your account on the API: API keys, signed webhooks and the free test mode, so you can try calls before going live. You pay it once." },
  { q: "What else might we pay for?", a: "DLT registration, which Indian regulation requires for commercial calling (₹5,900 a year, at actuals); WhatsApp template messages, charged by Meta through your WhatsApp provider; analysis of your team's human calls, per minute of recording; and 18% GST." },
  { q: "Are prices inclusive of GST?", a: "No. All prices exclude 18% GST." },
  { q: "Do you offer volume pricing?", a: "Yes. Enterprise calling is ₹3.49 a minute, for high volumes, multiple teams or a dedicated calling line. Talk to us." },
  { q: "How do we pay for calls?", a: "Calls draw on your account balance, and dialling stops if the balance runs out, so a bill can never run away. Top up to resume." },
];

export default function Page() {
  return (
    <PageShell
      path="/pricing/"
      eyebrow="Pricing"
      h1="Pay for the minutes your agents talk. Nothing for the ones they don't."
      lede="Telephony, speech, voices, transcripts and analysis of AI calls are all included. Pick a yearly Dashboard plan, or use the API: a one-time ₹5,000 setup, then ₹3.99 a minute, pay as you go (₹3.49 for Enterprise). Start with a 7-day free trial either way."
      faqs={FAQS}
      faqTitle="Pricing questions"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Telleo AI voice agents",
          serviceType: "AI voice calling agents",
          description: "AI voice agents for outbound and inbound business calls in Hindi, English, Hinglish and 9 regional Indian languages, billed per minute.",
          url: `${SITE}/pricing/`,
          provider: { "@id": `${SITE}/#org` },
          areaServed: { "@type": "Country", name: "India" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Telleo plans",
            itemListElement: [
              { "@type": "Offer", name: "Dashboard Starter", price: "5000", priceCurrency: "INR", description: "Per year; 100 credits, 1 user; excludes GST" },
              { "@type": "Offer", name: "Dashboard Team", price: "20000", priceCurrency: "INR", description: "Per year; 2,000 credits, up to 15 users; excludes GST" },
              { "@type": "Offer", name: "API setup", price: "5000", priceCurrency: "INR", description: "One-time API setup; then ₹3.99 per minute; excludes GST" },
              { "@type": "Offer", name: "Enterprise", price: "3.49", priceCurrency: "INR", description: "Per minute, volume rate; excludes GST" },
            ],
          },
        }}
      />
      <section className="wrap py-16 md:py-20">
        <PricingCards />
      </section>

      <section className="border-y border-line bg-paper">
        <div className="wrap py-20 md:py-24">
          <p className="eyebrow">Worked examples</p>
          <h2 className="h-section mt-3 max-w-3xl text-ink">What real volumes cost, with the arithmetic.</h2>
          <p className="lede mt-4 max-w-2xl">On the API, at ₹3.99 a minute. All figures exclude GST and DLT.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {EXAMPLES.map((e) => (
              <div key={e.t} className="card flex flex-col p-6">
                <h3 className="text-lg font-extrabold text-ink">{e.t}</h3>
                <p className="mt-1 text-sm text-slate-500">{e.s}</p>
                <dl className="mt-5 flex-1 space-y-3">
                  {e.rows.map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-paper p-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{k}</dt>
                      <dd className="mt-1 font-mono text-[0.82rem] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 rounded-xl border border-brand-200 bg-brand-50 p-3 text-sm font-medium text-brand-800">{e.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">What&apos;s in the rate</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">Included, and what isn&apos;t.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">Speech, language model and telephony are part of the per-minute rate, not separate line items. The main things billed separately are listed here.</p>
          </div>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {INCLUDED.map(([k, inc, n]) => (
              <li key={k} className="flex items-center gap-4 px-5 py-3.5">
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${inc ? "bg-brand-100 text-brand-800" : "bg-mist text-slate-500"}`}>
                  {inc ? <CheckIcon className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                </span>
                <span className="flex-1 font-medium text-ink">{k}</span>
                <span className="text-right text-sm text-slate-500">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink">
        <div className="wrap py-20 md:py-24">
          <h2 className="h-section text-white">Estimate your own month.</h2>
          <p className="mt-3 max-w-2xl text-lg text-slate-300">Your numbers at ₹3.99 a minute, and how many telecallers the same coverage would take.</p>
          <div className="mt-10"><RoiCalculator /></div>
        </div>
      </section>
    </PageShell>
  );
}
