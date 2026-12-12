import Link from "next/link";
import { Ear, Languages, MessageSquareWarning, ShieldCheck, Target } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { RealCalls } from "@/components/RealCalls";
import { SectionHeading } from "@/components/ui";
import { REAL_CALLS } from "@/content/realCalls";
import { TryAiCallPromo } from "@/components/TryAiCallPromo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/call-recordings/");

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${Math.round(s % 60)}S`;
const plain = (t: string) => t.replace(/\[(name|email|phone|number|place)\]/g, "[$1 beeped]");

const LISTEN_FOR = [
  { I: Languages, t: "Language on the caller's terms", d: "Hindi, Hinglish and English as people actually speak them, and a switch from English to Hindi the moment a caller asks." },
  { I: MessageSquareWarning, t: "Push-back, handled", d: "“You should have briefed first”, “why would I talk to a human?”, “fees तो बहुत है”. Listen to how the agent answers instead of repeating its script." },
  { I: Target, t: "One job, then a booking", d: "Each call qualifies, answers questions and ends with a specific slot agreed: a demo or an advisor callback." },
  { I: Ear, t: "Honest when it doesn't know", d: "The agents decline to guess a price or a batch start date and hand those to a person instead." },
];

const FAQS = [
  { q: "Are these real calls?", a: "Yes. They are recordings of real calls made by Telleo AI agents on the phone network, to people who had enquired, chosen from calls with a clean health check and a booked next step. The sample calls on our home page are different: those are scripted and voiced end to end by Telleo’s voices." },
  { q: "How do you protect the callers’ privacy?", a: "Every name, email address and phone number spoken on these calls is replaced by a beep in the audio and shown as “beeped” in the transcript. We checked each file twice after editing, with two separate transcription passes, to make sure nothing personal is still audible." },
  { q: "Were the recordings edited?", a: "Only to protect privacy and save your time: personal details are beeped, long silences are shortened, and the real estate call is two excerpts from an eight-minute call. Nothing the agent or the caller said was re-recorded or reordered." },
  { q: "Why does the audio sound like a phone call?", a: "Because it is one. Phone networks carry narrow-band 8 kHz audio, and these are the carrier’s own recordings. Your callers hear the agent exactly like this." },
  { q: "Can I hear Tamil, Telugu, Bengali or another language?", a: "Yes, live. Telleo speaks Hindi, English, Hinglish and 9 regional Indian languages. Use the live AI call page: type your institute’s name, pick a language and your phone dials an AI admission counsellor that answers in it." },
  { q: "Can the agent on my calls sound like this?", a: "Yes. These agents were set up in Telleo’s no-code builder with a script, questions and outcomes, and a voice chosen from 80+. A 20-minute demo is the quickest way to hear your own script on a real call." },
];

export default function Page() {
  return (
    <PageShell
      path="/call-recordings/"
      eyebrow="Real call recordings"
      h1="Hear real Telleo AI calls in Hindi, Hinglish and English."
      lede={
        <>
          Five real calls made by Telleo AI agents: admission enquiries, a real estate owner, and B2B prospects who push back, including one who switches from English to Hindi mid-call. Follow the transcript as it plays. Names, emails and phone numbers are beeped out.
        </>
      }
      faqs={FAQS}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Telleo AI call recordings",
          itemListElement: REAL_CALLS.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE}/call-recordings/#${c.slug}`,
            item: {
              "@type": "AudioObject",
              name: c.title,
              description: c.summary,
              contentUrl: `${SITE}${c.src}`,
              encodingFormat: "audio/mpeg",
              duration: isoDuration(c.secs),
              inLanguage: c.lang === "hi" ? ["hi-IN", "en-IN"] : c.languages.includes("Hindi") ? ["en-IN", "hi-IN"] : "en-IN",
              ...(c.recorded && { uploadDate: c.recorded }),
              transcript: c.turns.map((t) => `${t.who === "agent" ? "AI agent" : "Caller"}: ${plain(t.text)}`).join("\n"),
              isFamilyFriendly: true,
            },
          })),
        }}
      />

      <section className="wrap py-14 md:py-20">
        <RealCalls />
      </section>

      <section className="border-y border-line bg-paper">
        <div className="wrap py-16 md:py-20">
          <SectionHeading eyebrow="What to listen for" title="Four things that separate a good AI call from a robocall." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {LISTEN_FOR.map((x) => (
              <div key={x.t} className="card p-6">
                <x.I className="h-6 w-6 text-brand-700" />
                <h3 className="mt-4 font-extrabold text-ink">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Want the numbers behind calls like these?{" "}
            <Link href="/research/what-makes-ai-calls-sound-natural-2026/" className="font-semibold text-brand-700 underline underline-offset-4">
              What 14,442 AI calls taught us about sounding natural
            </Link>.
          </p>
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <SectionHeading eyebrow="The calls" title="Every recording, with a full transcript." />
        <div className="mt-10 space-y-6">
          {REAL_CALLS.map((c) => (
            <article key={c.slug} id={c.slug} className="card scroll-mt-24 p-6 md:p-8">
              <p className="eyebrow">{c.industry} · {c.languages.join(" → ")} · {mmss(c.secs)}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">{c.title}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{c.summary}</p>
              <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-500">
                <div><dt className="inline font-semibold text-slate-700">Outcome: </dt><dd className="inline">{c.outcome}</dd></div>
                <div><dt className="inline font-semibold text-slate-700">AI agent: </dt><dd className="inline">{c.agent}</dd></div>
                {c.recorded && (
                  <div><dt className="inline font-semibold text-slate-700">Recorded: </dt><dd className="inline"><time dateTime={c.recorded}>{new Date(`${c.recorded}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></dd></div>
                )}
              </dl>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {c.moments.map((m) => (
                  <li key={m.t} className="chip"><span className="font-mono text-brand-700">{mmss(m.t)}</span> {m.label}</li>
                ))}
              </ul>
              <details className="group mt-5 rounded-2xl border border-line">
                <summary className="cursor-pointer list-none px-5 py-3 font-semibold text-ink marker:hidden">
                  Read the full transcript <span className="text-slate-500 group-open:hidden">({c.turns.length} lines)</span>
                </summary>
                <ol className="space-y-2 border-t border-line px-5 py-4 text-[0.95rem] leading-relaxed" lang={c.lang}>
                  {c.turns.map((t, i) => (
                    <li key={i}>
                      <span className="font-mono text-xs text-slate-400">{mmss(t.t)}</span>{" "}
                      <strong className={t.who === "agent" ? "text-brand-800" : "text-ink"}>{t.who === "agent" ? "AI agent" : "Caller"}:</strong>{" "}
                      <span className="text-slate-700">{plain(t.text)}</span>
                      {t.en && <span lang="en" className="block pl-10 text-sm italic text-slate-500">{plain(t.en)}</span>}
                    </li>
                  ))}
                </ol>
              </details>
              <p className="mt-3 text-xs text-slate-500">{c.edits}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 flex max-w-3xl gap-2 text-sm leading-relaxed text-slate-500">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
          These are calls from businesses using Telleo, shared to show how the agents sound, not as case studies. Results on your calls depend on your leads, your script and your offer.
        </p>
      </section>

      <TryAiCallPromo eyebrow="Now try one yourself" />
    </PageShell>
  );
}
