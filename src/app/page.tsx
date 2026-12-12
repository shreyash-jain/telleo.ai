import Link from "next/link";
import {
  ArrowRight, AudioLines, BadgeCheck, Bot, BrainCircuit, CalendarCheck, CircleGauge, FileSpreadsheet, Globe, Headphones,
  Languages, Lock, Mail, MessageCircle, Mic, PhoneCall, PhoneForwarded, PhoneOutgoing, Repeat, ShieldCheck, Sparkles,
  Timer, UserCheck, Users, Webhook, Workflow, X as XIcon, Zap,
} from "lucide-react";
import { HeroCallDemo } from "@/components/HeroCallDemo";
import { RotatingWords, SamplePlayer } from "@/components/Interactive";
import { RoiCalculator } from "@/components/RoiCalculator";
import { SampleCalls } from "@/components/SampleCalls";
import { RealCalls } from "@/components/RealCalls";
import { TryAiCallPromo } from "@/components/TryAiCallPromo";
import { PricingCards } from "@/components/Pricing";
import { DemoForm } from "@/components/DemoForm";
import { Clients } from "@/components/Clients";
import { BuilderMock, HealthLog, IntelligenceCard, OutcomeFlow } from "@/components/Visuals";
import { Check, CheckList, FaqList, Icon, SectionHeading } from "@/components/ui";
import { USE_CASES } from "@/content/useCases";
import { INDUSTRIES } from "@/content/industries";
import { POSTS, formatPostDate, postPath } from "@/content/posts";
import { LandscapeMap, Legend } from "@/components/research/charts";
import {
  HOME_MAP_LABELS, LANDSCAPE_CSV, LANDSCAPE_SLUG, OTHERS, PHONE_MAP_LABELS, TELLEO, VENDORS, capCount, landscapeMapPoints,
} from "@/content/research/landscape";
import { TEST_LINE, TEST_LINE_DISPLAY, bookHref } from "@/lib/site";

const HBR = "https://hbr.org/2011/03/the-short-life-of-online-sales-leads";

const STATS = [
  { v: "~60 s", l: "from lead arriving to first call" },
  { v: "80+", l: "voices across 7 speech engines" },
  { v: "12", l: "languages: Hindi, English, Hinglish + 9 regional" },
  { v: "₹3.99", l: "a minute on the API, pay as you go" },
  { v: "100%", l: "of AI calls transcribed, analysed and graded" },
];

const STEPS = [
  { n: "01", t: "Describe the job", d: "Write a brief in plain words, or pick a template. Telleo drafts the script, the questions to ask and the outcomes to choose from.", I: Bot },
  { n: "02", t: "Pick a voice", d: "Audition 80+ male and female voices in Hindi, English, Hinglish and regional languages. The preview plays exactly what the caller will hear.", I: Mic },
  { n: "03", t: "Connect your leads", d: "Meta and Google lead forms, your website, a CSV, or any system that can send a webhook. New leads trigger a call in about a minute.", I: Workflow },
  { n: "04", t: "Telleo calls and acts", d: "It talks, captures the answers, books the meeting or transfers the hot lead, then writes the outcome to your CRM and follows up.", I: PhoneOutgoing },
];

const PILLARS = [
  { href: "/ai-voice-agents/", I: PhoneCall, t: "AI voice agents", d: "Outbound and inbound calls that qualify, book and remind, with live transfer to your team when a lead is hot." },
  { href: "/agent-builder/", I: Bot, t: "No-code agent builder", d: "Opening line, script, questions, outcomes, voice and handoff numbers. Drafted from a brief, improved from real calls." },
  { href: "/automations/", I: Zap, t: "Actions after every call", d: "Assign, retry, stop, book, send WhatsApp or email, fire a webhook. Rules you set, run within a minute of hang-up." },
  { href: "/call-intelligence/", I: BrainCircuit, t: "Call intelligence", d: "Summaries, objections, sentiment, talk ratio, coaching tips and rep scores for AI calls and your team's calls." },
  { href: "/call-quality-monitoring/", I: CircleGauge, t: "Call health & QA", d: "Every AI call gets a green, amber or red verdict with the reason, so you find the bad call before a customer complains." },
  { href: "/voices-and-languages/", I: Languages, t: "Voices & languages", d: "Everyday phone Hindi, Indian English and Hinglish, plus Tamil, Telugu, Marathi, Bengali, Gujarati, Kannada, Malayalam, Punjabi and Odia." },
];

const HUMAN = [
  { t: "It lets people say “haan”", d: "A “haan”, “achha” or “okay” while the agent is talking doesn't derail it. It carries on, and the yes still counts.", ex: "Caller: “haan…” → agent keeps going" },
  { t: "It never parrots answers back", d: "No “Okay, so you scored ninety-four.” It moves to the next question. Phone numbers and booked times are read back once, on purpose.", ex: "“बहुत बढ़िया score है, अब…”" },
  { t: "Built not to repeat itself", d: "A sentence already said in the call is blocked from being said again. When it has to ask twice, it uses shorter, different words.", ex: "Same line twice → blocked" },
  { t: "Hindi grammar that fits the voice", d: "A female voice says “कर रही हूँ”, a male voice “कर रहा हूँ”. Unsure of the caller's gender? It says “Rahul जी”, never a guess.", ex: "मैं आपकी मदद कर रही हूँ" },
  { t: "Everyday phone Hindi", d: "“Enquiry”, not “पूछताछ”. It speaks the Hinglish your customers speak, not a textbook.", ex: "आपका demo confirm हो गया" },
  { t: "It sounds like a phone line", d: "Telephone-band voice shaping and a faint room tone, so it sounds like a calling desk, not a studio recording.", ex: "Sounds like a calling desk" },
  { t: "It turns “kal shaam” into a booking", d: "When a caller agrees a day and time in their own words, the analysis resolves it to an exact date and time and books it on your booking page.", ex: "कल शाम 6 बजे → Sat, 6:00 pm, booked" },
  { t: "It knows when to stop", d: "If it can't hear the caller twice, it closes politely instead of apologising in a loop. It won't hang up on someone who speaks after goodbye.", ex: "No loops, no rude hang-ups" },
];

const COMPARE = [
  { k: "First call after a lead arrives", a: "About 60 seconds, inside your calling hours", b: "When someone is free", c: "Instant, but one-way" },
  { k: "Holds a real conversation", a: "Yes, with interruptions", b: "Yes", c: "No, press 1 / press 2" },
  { k: "Hindi, English, Hinglish + regional", a: "12 languages, one per agent", b: "Depends on who you hire", c: "Pre-recorded only" },
  { k: "Captures answers into the CRM", a: "Every call, automatically", b: "If they remember to", c: "Keypad inputs only" },
  { k: "Books meetings and sends WhatsApp", a: "On the call, automatically", b: "Manually, later", c: "No" },
  { k: "Every call transcribed and analysed", a: "Yes, with a health verdict", b: "Rarely reviewed", c: "No" },
  { k: "Scales for a campaign spike", a: "Same day", b: "Hire and train", c: "Yes" },
  { k: "Handles a complex negotiation", a: "No, it transfers to your team", b: "Yes", c: "No" },
];

const INTEGRATIONS = [
  { I: Globe, t: "Meta lead ads", d: "Facebook and Instagram forms" },
  { I: Globe, t: "Google lead forms", d: "Ads and Google Forms" },
  { I: Webhook, t: "Website forms", d: "Any form, via webhook" },
  { I: FileSpreadsheet, t: "CSV & Excel", d: "Import lists in bulk" },
  { I: Users, t: "Built-in CRM", d: "Pipelines, owners, statuses" },
  { I: MessageCircle, t: "WhatsApp Business", d: "Approved templates" },
  { I: Mail, t: "Email", d: "Follow-ups and summaries" },
  { I: CalendarCheck, t: "Booking pages", d: "Meetings booked on the call" },
  { I: Webhook, t: "Webhooks & HTTP", d: "Push outcomes anywhere" },
  { I: PhoneCall, t: "Telephony included", d: "No SIMs or dialers needed" },
  { I: Headphones, t: "Exotel & Airtel IQ", d: "Keep them for your team" },
  { I: Workflow, t: "Workflows", d: "Call → WhatsApp → email → webhook" },
];

const FAQS = [
  { q: "Will callers know they are talking to an AI?", a: "You decide how the agent introduces itself. We recommend saying it is an AI assistant for your business in the opening line. What callers do notice is that it answers their question, doesn't repeat itself and gets them to a person when they need one." },
  { q: "Which languages does Telleo speak?", a: "Twelve: Hindi, English and Hinglish, including callers who switch between them mid-sentence, plus Tamil, Telugu, Marathi, Bengali, Gujarati, Kannada, Malayalam, Punjabi and Odia." },
  { q: "Do we need our own telephony, SIM cards or dialer?", a: "No. Calls run on Telleo's lines. If you want a dedicated caller ID, we can put the AI on its own line. Your human team can stay on Exotel or Airtel IQ for their calls." },
  { q: "What happens when a lead is ready to buy?", a: "You choose. The agent can transfer the call live to your team's numbers, book a meeting on your booking page, or mark the lead hot and assign it to a rep the moment the call ends." },
  { q: "Can we hear and check every call?", a: "Yes. Every AI call is transcribed (and recorded, with recording switched on for your line), gets a summary, an outcome and a lead score, and a green, amber or red health verdict that tells you if anything went wrong on the call." },
  { q: "How is Telleo priced?", a: "Two ways. Dashboard plans from ₹5,000 a year include credits and users. The API has a one-time ₹5,000 setup fee, then ₹3.99 per minute of conversation, pay as you go; Enterprise volumes get ₹3.49 a minute. Telephony, recordings and analysis of AI calls are included. Prices exclude GST; DLT registration is charged at actuals." },
  { q: "Does it work with our CRM?", a: "The Telleo dashboard has its own lead management, so outcomes, owners and follow-ups land in one place. If you run another system, leads can come in by webhook or CSV and outcomes can go out by webhook." },
  { q: "Is AI calling allowed in India?", a: "Yes, within TRAI's rules. Commercial calling needs DLT registration, which we complete with you. Under TRAI's September 2026 amendment, once it comes into force (30 to 60 days after Gazette publication), AI voice calls count as application-to-person (A2P) calls that must be declared to the telecom operator, and an enquiry supports commercial calls for seven days; after that you need explicit consent. Read our TRAI and DLT guide and confirm your case with counsel." },
  { q: "What will the agent not do?", a: "It isn't built to negotiate complex deals or take card payments on the call, and your script should keep it from giving medical, legal or financial advice. Script it to hand those moments to your team. It can send a payment link on WhatsApp if the caller agrees." },
];

export default function Home() {
  const posts = POSTS.slice(0, 4);
  return (
    <main>
      {/* ───────────── Hero ───────────── */}
      <section className="relative -mt-16 overflow-hidden bg-ink pb-16 pt-28 text-white md:-mt-[4.5rem] md:pb-24 md:pt-36">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="glow-brand pointer-events-none absolute -left-40 top-10 h-[36rem] w-[36rem] opacity-70" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div>
            <Link href="/engine-v2/" className="group inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-slate-200 transition hover:bg-brand/20" data-track="v2_pill">
              <span className="rounded-full bg-brand px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-ink">New</span>
              Telleo Engine v2 is live: faster, more natural calls
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </Link>
            <h1 className="h-display mt-6 text-[2.6rem] sm:text-6xl xl:text-[4.4rem]">
              AI agents that
              <br />
              <RotatingWords
                className="text-brand"
                words={["call every lead.", "qualify buyers.", "book the demo.", "chase payments.", "answer your line."]}
              />
              <br />
              <span className="text-slate-300">In Hinglish, too.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Telleo is an{" "}
              <Link href="/ai-telecaller/" className="text-white underline decoration-brand/60 underline-offset-4 hover:decoration-brand">AI telecaller</Link>{" "}
              that phones every new enquiry in about 60 seconds, holds a natural conversation in Hindi, English or
              Hinglish, captures the answers you need, books the meeting or hands the hot lead to your team, and writes
              the outcome into your CRM.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={bookHref()} className="btn btn-primary btn-lg" data-track="book_demo">
                Book a demo <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${TEST_LINE}`} className="btn btn-ghost-dark btn-lg" data-track="call_test_line">
                <PhoneCall className="h-4 w-4 text-brand" /> Talk to our AI: {TEST_LINE_DISPLAY}
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              <Link href="/try-ai-call/" className="font-semibold text-white underline decoration-brand/60 underline-offset-4 hover:decoration-brand" data-track="try_ai_call_hero">
                Try a free AI call in your language
              </Link>{" "}
              · हिन्दी, தமிழ், తెలుగు, বাংলা, मराठी and 5 more
            </p>
            <div className="mt-6 max-w-md">
              <SamplePlayer />
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              {["Telephony included", "No code", "Pay per minute", "Every call transcribed"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-brand" /> {t}</li>
              ))}
            </ul>
          </div>
          <HeroCallDemo />
        </div>

        <div className="wrap relative mt-16 md:mt-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-5">
            {STATS.map((s) => (
              <div key={s.l} className="bg-ink px-5 py-5 last:col-span-2 md:last:col-span-1">
                <dt className="sr-only">{s.l}</dt>
                <dd className="h-display text-3xl text-white">{s.v}</dd>
                <dd className="mt-1 text-sm text-slate-400">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Clients />

      {/* ───────────── Industries strip ───────────── */}
      <section className="border-b border-line bg-white">
        <div className="wrap flex flex-col gap-4 py-7 md:flex-row md:items-center">
          <p className="shrink-0 text-sm font-semibold text-slate-500">Built for teams that live on the phone</p>
          <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 md:flex-wrap">
            {INDUSTRIES.map((i) => (
              <li key={i.slug} className="shrink-0">
                <Link href={`/industries/${i.slug}/`} className="chip hover:border-brand hover:text-ink">
                  <Icon name={i.icon} className="h-4 w-4 text-brand-700" /> {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Try a live AI call (/try-ai-call/) ───────────── */}
      <TryAiCallPromo />

      {/* ───────────── Real recorded calls ───────────── */}
      <section id="real-calls" className="scroll-mt-20 border-b border-line bg-white">
        <div className="wrap py-20 md:py-28">
          <SectionHeading
            eyebrow="Real call recordings"
            title="Real calls. Real callers. Hindi, Hinglish and English."
            lede="Recorded Telleo calls with people who enquired: objections, a mid-call switch from English to Hindi, and a booked next step every time. Personal details are beeped out."
          />
          <div className="mt-10">
            <RealCalls compact />
          </div>
        </div>
      </section>

      {/* ───────────── Sample calls ───────────── */}
      <section id="sample-calls" className="scroll-mt-20 border-b border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <SectionHeading
            eyebrow="Sample calls"
            title="Hear Telleo on your kind of call."
            lede="Four everyday scripted calls, each in Hinglish, English and Bengali, voiced by Telleo’s own voices. Pick one and follow the transcript as it plays."
          />
          <div className="mt-10">
            <SampleCalls />
          </div>
        </div>
      </section>

      {/* ───────────── The problem ───────────── */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The problem"
              title="Leads go cold in hours. Many teams take a day or more to call back."
              lede="A lead is most likely to talk to you in the first hour after they ask. By the time a busy team gets to them, they may have enquired elsewhere, stopped picking up unknown numbers, or bought."
            />
            <ul className="mt-8 space-y-4">
              {[
                "Your callers can't dial every lead within the hour, at 9 pm, or on a Sunday.",
                "Half the day goes on unanswered calls, voicemails and wrong numbers.",
                "Answers live in notebooks and memory, not in the CRM.",
                "Nobody has time to listen to calls, so nobody knows why leads are lost.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-slate-700">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-50"><XIcon className="h-3 w-3 text-rose" /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <figure className="rounded-[1.75rem] border border-line bg-paper p-6 md:p-8">
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "7×", l: "more likely to qualify a lead when firms tried to contact it within an hour, versus an hour later" },
                { v: "60×", l: "more likely than companies that waited 24 hours or longer" },
                { v: "42 h", l: "average first response among companies that replied within 30 days" },
                { v: "23%", l: "of companies never responded to the lead at all" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <p className="h-display text-4xl text-brand-700 md:text-5xl">{s.v}</p>
                  <p className="mt-2 text-sm leading-snug text-slate-600">{s.l}</p>
                </div>
              ))}
            </div>
            <figcaption className="mt-5 text-xs leading-relaxed text-slate-500">
              Source: Oldroyd, McElheran &amp; Elkington,{" "}
              <a href={HBR} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline">
                “The Short Life of Online Sales Leads”
              </a>
              , Harvard Business Review, March 2011. The 42 hours and 23% come from the authors' audit of 2,241 U.S. companies; the 7× and 60× from their separate study of 1.25 million leads at 42 U.S. companies.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section className="border-y border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <SectionHeading
            center
            eyebrow="How it works"
            title="From a new lead to a booked meeting, without anyone dialling."
            lede="Set it up once. After that, every lead that comes in gets a call, a conversation and a next step."
          />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.n} className="card relative p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-brand"><s.I className="h-5 w-5" /></span>
                  <span className="font-mono text-sm text-slate-400">{s.n}</span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{s.d}</p>
                {i < STEPS.length - 1 && <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-300 lg:block" aria-hidden />}
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center">
            <BuilderMock />
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-ink">Your script, your outcomes, your rules.</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Every agent is built from the same few fields: what it says first, what it must find out, the outcomes it
                can choose, who it hands over to, and how long it may talk. Telleo drafts the script, opening line, questions and outcomes from a short brief,
                scores the script against a rubric built from real call failures, and revises it from your feedback and the agent&apos;s recent calls.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/agent-builder/" className="btn btn-dark">Explore the agent builder <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/how-it-works/" className="btn btn-outline">How a call works</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Platform ───────────── */}
      <section className="wrap py-20 md:py-28">
        <SectionHeading
          eyebrow="The platform"
          title="Not just a voice bot. The whole calling desk."
          lede="Telleo is the agent, the phone lines, the CRM that acts on every outcome, and the quality team that checks every AI call."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <Link key={p.href} href={p.href} className="card card-hover group flex flex-col p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand group-hover:text-ink">
                <p.I className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-ink">{p.t}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-slate-600">{p.d}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────── Sounds human ───────────── */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="wrap relative py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <SectionHeading
              dark
              eyebrow="Conversation quality"
              title="Tuned on real Indian phone calls, not lab demos."
              lede="Telleo grew out of admissions calling, where parents interrupt, switch languages and say “haan” mid-sentence. Every rule below exists because a real call went wrong without it."
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/voices-and-languages/#voice-library" className="btn btn-primary">Hear the voices <AudioLines className="h-4 w-4" /></Link>
              <a href={`tel:${TEST_LINE}`} className="btn btn-ghost-dark"><PhoneCall className="h-4 w-4 text-brand" /> Test it yourself</a>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HUMAN.map((h) => (
              <div key={h.t} className="card-dark flex flex-col p-6">
                <h3 className="font-bold text-white">{h.t}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{h.d}</p>
                <p className="mt-4 rounded-lg bg-white/[0.05] px-3 py-2 text-[0.8rem] font-semibold text-brand-300">{h.ex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Engine v2 ───────────── */}
      <section className="wrap pt-20 md:pt-28">
        <Link href="/engine-v2/" className="group grid items-center gap-8 overflow-hidden rounded-[2rem] border border-brand-200 bg-brand-50 p-8 md:grid-cols-[1.3fr_1fr] md:p-12" data-track="v2_band">
          <div>
            <p className="eyebrow">New · October 2026</p>
            <h2 className="h-section mt-3 text-ink">Telleo Engine v2 is live.</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
              Over 150 changes from listening to real calls: it talks through “haan”, never starts over a caller, answers
              a question that cuts in, replies faster, and keeps the call going if a vendor stalls.
            </p>
            <span className="mt-6 inline-flex items-center gap-1 font-bold text-brand-800">See what&apos;s new <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {["Natural turn-taking", "~0.3 s faster replies", "Vendor failover in ~3 s", "Says it once", "Hindi that listens", "30-second billing"].map((x) => (
              <li key={x} className="rounded-xl bg-white px-4 py-3 font-semibold text-ink ring-1 ring-brand-200">{x}</li>
            ))}
          </ul>
        </Link>
      </section>

      {/* ───────────── After the call ───────────── */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="After the call"
              title="Every call ends with a next step, not a note."
              lede="When the caller hangs up, Telleo reads the whole conversation and picks the outcome from your own list, with a summary, a lead score from 1 to 10 and the answers it heard. Then your rules run."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  "Hot leads assigned to a rep, or transferred live while the caller is still on the line.",
                  "Meetings booked on your booking page when a day and time were agreed.",
                  "WhatsApp and email sent only when the caller said yes, tracked for delivery and never sent twice.",
                  "Unanswered workflow calls retried after a gap you set; a “not interested” stops that lead's retries.",
                  "A call where nobody really spoke is marked Incomplete, never Not interested.",
                ]}
              />
            </div>
            <Link href="/automations/" className="btn btn-dark mt-8">See automations <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <OutcomeFlow />
        </div>
      </section>

      {/* ───────────── Intelligence + health ───────────── */}
      <section className="border-y border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <SectionHeading
            center
            eyebrow="See every call"
            title="Know what happened on every call. Including your team's."
            lede="Call intelligence analyses AI calls for free and your human calls for a small per-minute fee. Call health grades every AI call green, amber or red, so a bad call stands out in the call log."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <IntelligenceCard />
              <div className="mt-6 flex items-start gap-3">
                <BrainCircuit className="mt-1 h-5 w-5 shrink-0 text-brand-700" />
                <p className="text-slate-600">
                  <strong className="text-ink">Call intelligence.</strong> Summary, objections and whether they were
                  handled, sentiment, talk ratio, rep score against your rubric and a coaching tip, for AI and human calls,
                  in Hindi, English or Hinglish. <Link href="/call-intelligence/" className="font-semibold text-brand-700 underline underline-offset-4">More</Link>
                </p>
              </div>
            </div>
            <div>
              <HealthLog />
              <div className="mt-6 flex items-start gap-3">
                <CircleGauge className="mt-1 h-5 w-5 shrink-0 text-brand-700" />
                <p className="text-slate-600">
                  <strong className="text-ink">Call health.</strong> A green, amber or red verdict on every AI call with
                  the reason: long silences, a caller it couldn&apos;t hear, answers it missed, a voicemail, a failed
                  transfer. If something wasn&apos;t measured, it says so. <Link href="/call-quality-monitoring/" className="font-semibold text-brand-700 underline underline-offset-4">More</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Use cases ───────────── */}
      <section className="wrap py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Use cases" title="Nine jobs Telleo does on the phone every day." />
          <Link href="/use-cases/" className="btn btn-outline shrink-0">All use cases <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u) => (
            <Link key={u.slug} href={`/use-cases/${u.slug}/`} className="card card-hover group flex gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-brand"><Icon name={u.icon} className="h-5 w-5" /></span>
              <span>
                <span className="block font-bold text-ink group-hover:text-brand-700">{u.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{u.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────── ROI ───────────── */}
      <section className="bg-ink text-white">
        <div className="wrap py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionHeading
                dark
                eyebrow="Cost calculator"
                title="What would it cost to call every lead?"
                lede="Move the sliders to match your business. Telleo bills in 30-second pulses at a per-minute rate; unanswered calls aren't charged, and workflow calls retry them automatically."
              />
              <ul className="mt-8 space-y-3 text-slate-300">
                <li className="flex gap-3"><Timer className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> Every lead called in about a minute, inside the hours you set.</li>
                <li className="flex gap-3"><UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> Your team spends its time on leads that said yes.</li>
                <li className="flex gap-3"><Repeat className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> Follow-ups and retries happen without reminders.</li>
              </ul>
            </div>
            <RoiCalculator />
          </div>
        </div>
      </section>

      {/* ───────────── Compare ───────────── */}
      <section className="wrap py-20 md:py-28">
        <SectionHeading
          eyebrow="Compare"
          title="Telleo, a telecalling team, or an IVR?"
          lede="The usual answer is Telleo plus a smaller, sharper human team. Here is the honest split."
        />
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[46rem] text-left text-sm">
            <thead>
              <tr className="bg-paper">
                <th className="px-5 py-4 font-semibold text-slate-500" />
                <th className="px-5 py-4 text-base font-extrabold text-ink">
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-brand" /> Telleo</span>
                </th>
                <th className="px-5 py-4 font-bold text-ink">Telecalling team</th>
                <th className="px-5 py-4 font-bold text-ink">IVR / robocalls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARE.map((r) => (
                <tr key={r.k}>
                  <th scope="row" className="px-5 py-4 font-semibold text-slate-700">{r.k}</th>
                  <td className="bg-brand-50/60 px-5 py-4 font-semibold text-ink">{r.a}</td>
                  <td className="px-5 py-4 text-slate-600">{r.b}</td>
                  <td className="px-5 py-4 text-slate-600">{r.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link href="/compare/telleo-vs-telecallers/" className="chip hover:border-brand">Telleo vs telecallers</Link>
          <Link href="/compare/telleo-vs-ivr/" className="chip hover:border-brand">Telleo vs IVR</Link>
          <Link href="/compare/telleo-vs-ringg/" className="chip hover:border-brand">Telleo vs Ringg AI</Link>
          <Link href="/compare/telleo-vs-vomyra/" className="chip hover:border-brand">Telleo vs Vomyra</Link>
          <Link href="/compare/telleo-vs-build-your-own/" className="chip hover:border-brand">Telleo vs build your own</Link>
        </div>
      </section>

      {/* ───────────── Research: platform map ───────────── */}
      <section className="wrap pb-20 md:pb-28" aria-labelledby="landscape-heading">
        <div className="grid items-center gap-8 rounded-3xl border border-line bg-paper p-4 sm:p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <SectionHeading
              id="landscape-heading"
              eyebrow="Telleo Research"
              title={`Where ${VENDORS.length} AI calling platforms sit.`}
              lede={`We scored ${OTHERS.length} Indian and global voice-AI vendors, and Telleo, on the same 14 capabilities: how well the agent converses, and how much of the business workflow around the call it runs.`}
            />
            <dl className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
              {[
                { v: `${capCount("built_in_crm")} of ${OTHERS.length}`, l: "document a built-in CRM" },
                { v: `${capCount("lead_source_connectors")} of ${OTHERS.length}`, l: "connect lead ads natively" },
                { v: `${capCount("whatsapp_followup")} of ${OTHERS.length}`, l: "follow up on WhatsApp" },
              ].map((s) => (
                <div key={s.l} className="flex items-baseline gap-3 rounded-2xl border border-line bg-white px-4 py-3 sm:block sm:p-4">
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="shrink-0 text-2xl font-extrabold tracking-tight text-ink">{s.v}</dd>
                  <dd className="text-sm leading-snug text-slate-600 sm:mt-1">{s.l}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={`/research/${LANDSCAPE_SLUG}/`} className="btn btn-primary">
                Read the landscape <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={LANDSCAPE_CSV} download className="btn btn-outline">Download CSV</a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              Every score links to the vendor&apos;s own pages. Telleo is scored with the same rubric from its public pages
              ({TELLEO.breadth} of 14); the method and limits are in the report.
            </p>
          </div>
          <figure className="rounded-2xl border border-line bg-white p-3 sm:p-4 md:p-6">
            <Legend keys={["telleo", "india", "global"]} />
            <div className="hidden sm:block">
              <LandscapeMap
                ariaLabel={`Map of ${VENDORS.length} AI calling platforms by conversation and business-workflow coverage. Telleo scores ${TELLEO.conversation}% and ${TELLEO.workflow}%.`}
                xLabel="Conversation coverage"
                yLabel="Business-workflow coverage"
                zones={["Workflow-first", "Full-stack", "Point tools", "Conversation-first"]}
                points={landscapeMapPoints(HOME_MAP_LABELS)}
                textScale={1.2}
                minWidthClass="min-w-0"
              />
            </div>
            <div className="sm:hidden">
              <LandscapeMap
                ariaLabel={`Map of ${VENDORS.length} AI calling platforms by conversation and business-workflow coverage.`}
                xLabel="Conversation"
                yLabel="Workflow"
                zones={["Workflow-first", "Full-stack", "Point tools", "Conversation-first"]}
                points={landscapeMapPoints(PHONE_MAP_LABELS)}
                textScale={1.5}
                minWidthClass="min-w-0"
              />
            </div>
            <figcaption className="mt-3 text-xs text-slate-500">
              Share of 7 conversation and 7 business-workflow capabilities each vendor documents publicly. Hover a point for details.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────────── Integrations ───────────── */}
      <section className="border-y border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Fits how you work"
                title="Leads in from anywhere. Outcomes out to anywhere."
                lede="Telleo brings its own phone lines and CRM, so you can start without an IT project. If you already run other systems, connect them by webhook or file."
              />
              <p className="mt-6 text-sm text-slate-500">
                No native Salesforce, HubSpot or Zoho app yet. Anything that can send or receive a webhook works.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {INTEGRATIONS.map((x) => (
                <li key={x.t} className="rounded-2xl border border-line bg-white p-4">
                  <x.I className="h-5 w-5 text-brand-700" />
                  <p className="mt-3 text-sm font-bold text-ink">{x.t}</p>
                  <p className="text-xs text-slate-500">{x.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Trust ───────────── */}
      <section className="wrap py-20 md:py-28">
        <SectionHeading
          eyebrow="Safe to switch on"
          title="Guardrails first. Because it's calling your customers."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { I: ShieldCheck, t: "Can't run away", d: "Daily call caps, duplicate protection, a maximum call length per agent, and no dialling without balance." },
            { I: Lock, t: "Admin-only diagnostics", d: "Health verdicts and technical diagnostics are for your admins, and you choose which roles see full phone numbers." },
            { I: BadgeCheck, t: "DLT done with you", d: "We complete DLT registration with you and you choose the hours campaigns run. ₹5,900 a year at actuals." },
            { I: PhoneForwarded, t: "Humans stay in charge", d: "Live transfer, a handover rule for every outcome, and nothing is sent that the caller didn't agree to." },
          ].map((x) => (
            <div key={x.t} className="card p-6">
              <x.I className="h-6 w-6 text-brand-700" />
              <h3 className="mt-4 font-extrabold text-ink">{x.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          We don&apos;t hold SOC 2 or ISO 27001 certification today, and we won&apos;t claim we do.{" "}
          <Link href="/security/" className="font-semibold text-brand-700 underline underline-offset-4">Read how we handle data</Link>.
        </p>
      </section>

      {/* ───────────── Pricing ───────────── */}
      <section id="pricing" className="border-t border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <SectionHeading
            center
            eyebrow="Pricing"
            title="Simple per-minute pricing. Phone lines included."
            lede="No seat licences, no setup project. Pay for the minutes your agents talk."
          />
          <div className="mt-14"><PricingCards /></div>
          <p className="mt-8 text-center">
            <Link href="/pricing/" className="inline-flex items-center gap-1 font-bold text-brand-700">Full pricing, examples and FAQ <ArrowRight className="h-4 w-4" /></Link>
          </p>
        </div>
      </section>

      {/* ───────────── FAQ + resources ───────────── */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions buyers ask us first." />
            <p className="mt-4 text-slate-600">
              More in the <Link href="/faq/" className="font-semibold text-brand-700 underline underline-offset-4">full FAQ</Link>.
            </p>
            {posts.length > 0 && (
              <div className="mt-10 rounded-2xl border border-line p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">From the blog</p>
                <ul className="mt-4 space-y-3">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link href={postPath(p.slug)} className="group flex items-start gap-2 font-semibold text-ink hover:text-brand-700">
                        <Sparkles className="mt-1 h-4 w-4 shrink-0 text-brand-700" />
                        <span>
                          {p.title}
                          <time dateTime={p.published} className="mt-0.5 block text-xs font-medium text-slate-500">{formatPostDate(p.published)}</time>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/blog/" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-700">All guides <ArrowRight className="h-4 w-4" /></Link>
              </div>
            )}
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      {/* ───────────── Demo ───────────── */}
      <section id="demo" className="relative overflow-hidden bg-ink text-white">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="glow-brand pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] opacity-60" />
        <div className="wrap relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow eyebrow-dark">Book a demo</p>
            <h2 className="h-section mt-3 text-white">Hear your own script on a real phone call.</h2>
            <p className="mt-4 max-w-lg text-lg text-slate-300">
              In 20 minutes we&apos;ll build a first agent around your use case, call your phone with it, and show you the
              outcome, the recording and the dashboard.
            </p>
            <ul className="mt-8 space-y-3">
              {["A live call in Hindi, English, Hinglish or a regional language", "Your questions, outcomes and handover rules", "A clear price for your volume"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-slate-200"><Check /> {t}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-slate-400">
              Can&apos;t wait? Call <a href={`tel:${TEST_LINE}`} className="font-semibold text-brand-300 underline underline-offset-4">{TEST_LINE_DISPLAY}</a> and talk to one of our agents now.
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 text-ink shadow-2xl md:p-8">
            <p className="text-lg font-extrabold">Tell us about your calls</p>
            <p className="mt-1 text-sm text-slate-500">We reply within one working day.</p>
            <div className="mt-6"><DemoForm source="home" /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
