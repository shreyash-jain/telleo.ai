import Link from "next/link";
import { ArrowRight, CalendarClock, Gauge, Headphones, Languages, PhoneForwarded, Repeat, ShieldCheck, Wallet } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { CtaBand } from "@/components/ui";
import { CASE_AS_OF, CASE_CALLS, CASE_PATH, CASE_PERIOD } from "@/content/proof";

export const metadata = pageMetadata(CASE_PATH);

const STATS = [
  { v: CASE_CALLS, l: "AI calls made so far" },
  { v: "Growing", l: "more calls on the way as the season goes on" },
  { v: "Weeks", l: "not months, to reach this volume" },
  { v: "Every", l: "AI call transcribed, with an outcome" },
];

const GUARDRAILS = [
  { I: CalendarClock, t: "Calling hours, enforced", d: "Queued calls wait outside the hours you set and go out when the window opens, so nobody is rung at night." },
  { I: Gauge, t: "A daily cap you control", d: "Set how many calls go out per day and raise it as the campaign proves itself." },
  { I: Repeat, t: "No accidental re-dials", d: "Duplicate protection, and by default a number isn't called again within an hour or more than three times a day." },
  { I: PhoneForwarded, t: "Hot leads go to people", d: "When an applicant is ready, the agent transfers the call live to your counsellors' numbers or books a callback." },
  { I: Wallet, t: "No balance, no dialling", d: "Calls stop before a bill can run away. You always know what the campaign costs." },
  { I: Headphones, t: "Every call checked", d: "Transcript, summary, outcome and a green, amber or red health verdict on every AI call, so problems show up early." },
];

const FAQS = [
  { q: "Which university is this?", a: "We're keeping the name private until the university is ready to talk about it publicly." },
  { q: "Can Telleo handle our admission season's volume?", a: `This campaign has made ${CASE_CALLS} calls ${CASE_PERIOD}, and it keeps scheduling more. You set the daily cap and calling hours, and calls queue and go out within them.` },
  { q: "Which languages can the agent speak to applicants and parents?", a: "Twelve: Hindi, English and Hinglish, including callers who switch mid-sentence, plus Tamil, Telugu, Marathi, Bengali, Gujarati, Kannada, Malayalam, Punjabi and Odia." },
  { q: "What does a campaign like this cost?", a: "The API plan is ₹10,000 a year for the API and one AI calling agent, then ₹4 per minute of conversation from prepaid credits; Enterprise volumes get custom pricing. Telephony, recordings and analysis of AI calls are included. Prices exclude GST." },
];

export default function Page() {
  return (
    <PageShell
      path={CASE_PATH}
      dark
      eyebrow="Customer story · Higher education"
      h1={<>{CASE_CALLS} admission calls {CASE_PERIOD}. <span className="text-brand">For one university.</span></>}
      lede={<>A university in India runs its admissions calling on Telleo. Its AI agents have made {CASE_CALLS} calls so far, and more are on the way as the university schedules new campaigns. (Figures as of {CASE_AS_OF}. We&rsquo;ll name the university once it&rsquo;s ready to go public.)</>}
      visual={
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {STATS.map((s) => (
            <div key={s.l} className="bg-ink p-6">
              <dt className="sr-only">{s.l}</dt>
              <dd className="h-display text-3xl text-white md:text-4xl">{s.v}</dd>
              <dd className="mt-1 text-sm text-slate-400">{s.l}</dd>
            </div>
          ))}
        </dl>
      }
      faqs={FAQS}
      hideCta
    >
      <section className="wrap py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="prose-t">
            <h2 className="!mt-0">The admissions problem every university knows</h2>
            <p>
              Admission season brings enquiries from ads, portals, fairs and the university&rsquo;s own website faster than
              any counselling team can call them. Each one wants a quick answer about courses, fees, hostels and
              scholarships, often from a parent who prefers Hindi, and the institute that calls first usually gets the
              conversation.
            </p>
            <h2>Calling at a scale people can&rsquo;t</h2>
            <p>
              Telleo&rsquo;s AI agents make the first call and the follow-ups. Each call greets the applicant by name, answers
              the common questions, finds out what they want to study and what&rsquo;s holding them back, and hands anyone
              ready to talk to a counsellor. Every outcome lands in the CRM, so the counselling team spends its time on the
              applicants who are ready.
            </p>
            <p>
              That is how one university reached {CASE_CALLS} calls {CASE_PERIOD}, and why it keeps scheduling more.
            </p>
          </div>
          <div className="grid content-start gap-4">
            <div className="card p-6">
              <Languages className="h-5 w-5 text-brand-700" />
              <p className="mt-3 font-bold text-ink">Hear what admissions calls sound like</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Real Telleo calls with applicants and parents, names beeped out: fee objections, a mid-call switch from
                English to Hindi, callbacks booked.
              </p>
              <Link href="/call-recordings/" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
                Listen to real calls <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="card p-6">
              <ShieldCheck className="h-5 w-5 text-brand-700" />
              <p className="mt-3 font-bold text-ink">Try the admissions agent yourself</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Type your institute&rsquo;s name, pick a language and an AI admission counsellor calls your phone.
              </p>
              <Link href="/try-ai-call/" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700" data-track="try_ai_call_case">
                Try a free AI call <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="wrap py-16 md:py-20">
          <p className="eyebrow">Safe at this volume</p>
          <h2 className="h-section mt-3 max-w-3xl text-ink">Lakhs of calls, with the controls a university needs.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GUARDRAILS.map((g) => (
              <div key={g.t} className="card p-6">
                <g.I className="h-5 w-5 text-brand-700" />
                <p className="mt-3 font-bold text-ink">{g.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Planning your 2027 admission season?"
        body="Book a 20-minute demo. We'll build a first admissions agent around your courses and show you what calling every enquiry looks like."
      />
    </PageShell>
  );
}
