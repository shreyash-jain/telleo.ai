import { BlogShell, postMetadata, Callout, Table, WhereTelleoFits, Sources, InlineCta } from "@/components/BlogShell";
import Link from "next/link";
import { SALES_EMAIL } from "@/lib/site";
import { ALL_CAPS, CAP_LABELS, VENDORS, type CapValue, type Vendor } from "@/content/research/landscape";

export const metadata = postMetadata("best-ai-calling-agents-india");

const REPORT = "/research/voice-ai-platform-landscape-2026/";
const CSV = "/research/voice-ai-platform-landscape-2026.csv";

/** The report's own scoring: yes = 1, partial = 0.5, not offered or not documented = 0. */
const score = (v: Vendor) => ALL_CAPS.reduce((n, k) => n + (v.capabilities[k]?.value === "yes" ? 1 : v.capabilities[k]?.value === "partial" ? 0.5 : 0), 0);

/** India-built platforms scoring at least this many of the 14 capabilities. */
const MIN_SCORE = 9.5;

const RANKED = VENDORS.filter((v) => v.region === "india" || v.region === "telleo")
  .map((v) => ({ v, s: score(v) }))
  .filter((x) => x.s >= MIN_SCORE)
  .sort((a, b) => b.s - a.s || b.v.workflow - a.v.workflow || b.v.conversation - a.v.conversation || a.v.name.localeCompare(b.v.name));

const COUNT = RANKED.length;

const mark: Record<CapValue, string> = { yes: "✓", partial: "◐", no: "✗", unknown: "?" };

function perMinute(v: Vendor): string {
  const p = v.pricing.per_minute_from;
  if (p?.amount == null) return "Not published";
  const sym = p.currency === "INR" ? "₹" : p.currency === "USD" ? "$" : `${p.currency} `;
  return `from ${sym}${p.amount}/min`;
}

/** Capabilities a buyer in India usually asks about first, shown in the comparison table. */
const TABLE_CAPS = ["hindi_hinglish", "indic_languages", "live_transfer", "no_code_builder", "built_in_crm", "lead_source_connectors", "whatsapp_followup", "telephony_included"] as const;

const asOf = VENDORS.map((v) => v.asOf).sort().at(-1);

export default function Page() {
  return (
    <BlogShell
      slug="best-ai-calling-agents-india"
      takeaways={[
        `We scored ${COUNT} India-built AI calling platforms on the same 14 capabilities: Indian languages, live transfer, no-code building, a CRM, lead-form connectors, WhatsApp follow-up, call QA and included Indian phone lines.`,
        "Telleo scores highest (13.5 of 14), followed by Ringg AI (11.5), Vomyra and SquadStack (11 each). Telleo publishes this list, so the method, every source and the data are public for you to check.",
        "The platforms differ most on what happens around the call: a CRM, lead-ad connectors, WhatsApp follow-up and QA. Most handle the conversation itself well.",
        "Only some publish a per-minute price. Compare cost per qualified lead on your own calls, not the headline rate.",
        "Shortlist three, run the same script and the same leads through each, and judge on contact rate, qualified leads and booked meetings.",
      ]}
      toc={[
        { id: "answer", label: "The short answer" },
        { id: "how-we-scored", label: "How we scored them" },
        { id: "comparison", label: "Comparison table" },
        { id: "platforms", label: "The platforms, one by one" },
        { id: "choose", label: "How to choose" },
        { id: "telleo", label: "Where Telleo fits" },
        { id: "faq", label: "FAQ" },
      ]}
      faqs={[
        {
          q: "What is the best AI calling agent in India?",
          a: `On our published scoring of ${COUNT} India-built platforms, Telleo scores highest (13.5 of 14 capabilities), then Ringg AI, Vomyra and SquadStack. Telleo publishes this comparison, so check the method and sources yourself. The best choice for you depends on your languages, your lead sources and whether you need a built-in CRM, so test two or three on your own calls.`,
        },
        {
          q: "Which AI calling agents speak Hindi and Hinglish?",
          a: "Telleo, Vomyra, SquadStack, Bolna, Exotel, Sarvam AI, Smallest.ai, SubVerse AI and VoiceGenie document both Hindi and Hinglish (code-mixed Hindi and English). Ringg AI and Ozonetel document them only in part. Always test with your own callers' accents.",
        },
        {
          q: "How much does an AI calling agent cost in India?",
          a: "Among these platforms, published rupee prices start from about ₹2 to ₹6 a minute; some price in US dollars and others quote only on request. Telleo is ₹4 a minute in 30-second pulses on a ₹10,000-a-year API plan that includes one AI calling agent, excluding GST, with phone lines, speech and AI in the rate. Check what each price covers: telephony, speech, the language model and the CRM are sometimes billed separately.",
        },
        {
          q: "Is AI calling legal in India?",
          a: "Yes, with the usual telemarketing rules: commercial calls need DLT registration and should go to people who enquired or consented, within allowed hours, and data handling must follow the DPDP Act. Check how each vendor handles DLT, call timings and recordings.",
        },
        {
          q: "Can I try an AI calling agent before buying?",
          a: "Most vendors offer a demo. Telleo also lets you take a live AI call in 10 languages at telleo.ai/try-ai-call/ and offers a 7-day free trial with 50 credits.",
        },
      ]}
    >
      <h2 id="answer">The short answer</h2>
      <p>
        If you run sales, admissions or support in India and want an AI agent to call your leads in Hindi, English or a regional language, these are the {COUNT} India-built platforms that cover the most ground today. On our scoring, <strong>Telleo</strong> leads with 13.5 of 14 capabilities, then <strong>Ringg AI</strong> (11.5), <strong>Vomyra</strong> and <strong>SquadStack</strong> (11 each).
      </p>
      <Callout title="Who wrote this, and why you can check it">
        Telleo publishes this list and is one of the vendors in it. Every platform, Telleo included, is scored with the same 14 capabilities from its own public pages, and anything we could not find documented counts as zero. The full method, a source link for every score and a CC BY 4.0 dataset are in our <Link href={REPORT}>Voice AI Platform Landscape 2026</Link> report. Data as of {asOf}. Spot an error? Write to <a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a> and we will correct it.
      </Callout>

      <h2 id="how-we-scored">How we scored them</h2>
      <p>
        We looked at 37 AI calling platforms from India and abroad and kept the ones built in India that score at least {MIN_SCORE} of 14. Each capability counts 1 if the vendor documents it, 0.5 if partly, and 0 if not offered or not documented:
      </p>
      <p className="text-[0.95rem]">{ALL_CAPS.map((k) => CAP_LABELS[k]).join(" · ")}.</p>
      <p>
        This measures breadth: how much of the job a platform covers out of the box. It does not measure how natural the voice sounds on your calls, so listen to recordings and take a test call before you decide. You can hear <Link href="/call-recordings/">real Telleo calls here</Link>.
      </p>

      <h2 id="comparison">Comparison table</h2>
      <Table
        caption={`✓ documented · ◐ partly · ✗ not offered · ? not documented. Scores out of 14. Source: Telleo, Voice AI Platform Landscape 2026 (data as of ${asOf}).`}
        head={["#", "Platform", "Score", ...TABLE_CAPS.map((k) => CAP_LABELS[k]), "Per minute"]}
        rows={RANKED.map(({ v, s }, i) => [
          String(i + 1),
          v.name,
          String(s),
          ...TABLE_CAPS.map((k) => mark[v.capabilities[k]?.value ?? "unknown"]),
          perMinute(v),
        ])}
      />

      <InlineCta title="Hear an AI admission counsellor in your language">
        Take a free live call in Hindi, Tamil, Telugu, Bengali, Marathi and 5 more. <Link href="/try-ai-call/">Try an AI call</Link>
      </InlineCta>

      <h2 id="platforms">The platforms, one by one</h2>
      {RANKED.map(({ v, s }, i) => {
        const has = ALL_CAPS.filter((k) => v.capabilities[k]?.value === "yes").map((k) => CAP_LABELS[k]);
        const missing = ALL_CAPS.filter((k) => ["no", "unknown"].includes(v.capabilities[k]?.value ?? "unknown")).map((k) => CAP_LABELS[k]);
        return (
          <section key={v.name}>
            <h3 id={`p-${v.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              {i + 1}. {v.name} <span className="font-normal text-slate-500">· {s} of 14</span>
            </h3>
            {v.target && <p><strong>Who it is for, in its own words:</strong> {v.target}</p>}
            {v.languages && <p><strong>Languages it lists:</strong> {v.languages}</p>}
            <p><strong>Documents:</strong> {has.join(", ") || "none of the 14"}.</p>
            {missing.length > 0 && <p><strong>Not offered or not documented:</strong> {missing.join(", ")}.</p>}
            <p>
              <strong>Pricing:</strong> {perMinute(v)}{v.pricing.price_basis ? ` (${v.pricing.price_basis})` : ""}.{" "}
              {v.name === "Telleo" ? <Link href="/pricing/">Telleo pricing</Link> : <a href={v.website} rel="nofollow noopener" target="_blank">{v.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>}
            </p>
          </section>
        );
      })}

      <h2 id="choose">How to choose</h2>
      <ol>
        <li><strong>Start from your calls, not the feature list.</strong> Write down the one call you want to automate first (new-lead qualification, reminders, follow-ups) and the languages your callers speak.</li>
        <li><strong>Check what happens after the call.</strong> Where do answers go? Can hot leads be transferred live, meetings booked and WhatsApp messages sent without extra tools?</li>
        <li><strong>Compare full cost.</strong> Ask whether phone lines, speech, the AI model and the CRM are included, how minutes are billed (per second, 30 seconds or a full minute) and whether unanswered calls cost anything.</li>
        <li><strong>Run the same pilot on two or three.</strong> Same script, same leads, same week. Judge on contact rate, qualified leads, booked meetings and how many calls your team had to fix.</li>
      </ol>
      <p>
        Our <Link href="/blog/ai-calling-vendor-checklist/">AI calling vendor checklist</Link> has 20 questions to ask in the demo, and <Link href="/blog/ai-calling-vs-human-telecalling/">AI calling vs human telecalling</Link> shows how to work out cost per qualified lead.
      </p>

      <h2 id="telleo">Where Telleo fits</h2>
      <WhereTelleoFits>
        <p>
          <Link href="/">Telleo</Link> is an <Link href="/ai-telecaller/">AI telecaller</Link> for Indian businesses. It calls new leads from Meta and Google lead forms, your website or an uploaded list <strong>within about 60 seconds</strong>, in <strong>Hindi, English, Hinglish and 9 regional Indian languages</strong>, with phone lines included.
        </p>
        <p>
          After each call it saves the answers, a summary and a lead rating to its built-in CRM, <strong>transfers hot leads live</strong> to your team, books meetings and sends WhatsApp follow-ups. Every AI call gets a health check, and your team&apos;s own calls can be analysed too.
        </p>
        <p>
          API calling is ₹4 a minute in 30-second pulses on a ₹10,000-a-year plan that includes one AI calling agent, excluding GST. See <Link href="/pricing/">pricing</Link>, <Link href="/compare/">how Telleo compares</Link>, or <Link href="/try-ai-call/">take a live AI call</Link>.
        </p>
      </WhereTelleoFits>

      <Sources
        items={[
          { label: "Telleo — Voice AI Platform Landscape 2026: method, scores and a source link for every vendor", url: `https://telleo.ai${REPORT}`, checked: asOf ?? "2026-10-22" },
          { label: "Telleo — Voice AI Platform Landscape 2026 dataset (CSV, CC BY 4.0)", url: `https://telleo.ai${CSV}`, checked: asOf ?? "2026-10-22" },
        ]}
      />
    </BlogShell>
  );
}
