import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { LANGUAGES } from "@/lib/aiDemoCall";
import { TEST_LINE, TEST_LINE_DISPLAY } from "@/lib/site";

/** BCP 47 tags for the native-script labels, so screen readers and search engines read them right. */
const LANG_TAG: Record<string, string> = {
  english: "en", hinglish: "en", hindi: "hi", tamil: "ta", malayalam: "ml", kannada: "kn", telugu: "te", marathi: "mr", bengali: "bn", gujarati: "gu",
};

/**
 * Sends visitors to /try-ai-call/: each language chip opens the page with that language picked.
 * Used on the home page and under the call recordings.
 */
export function TryAiCallPromo({
  eyebrow = "Try it live, free",
  title = "Hear an AI admission counsellor for your institute, in your language.",
}: { eyebrow?: string; title?: string }) {
  return (
    <section id="try-ai-call" className="relative scroll-mt-20 overflow-hidden bg-ink text-white">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div className="glow-brand pointer-events-none absolute -right-40 -top-20 h-[30rem] w-[30rem] opacity-50" />
      <div className="wrap relative py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center [&>*]:min-w-0">
          <div>
            <p className="eyebrow eyebrow-dark">{eyebrow}</p>
            <h2 className="h-section mt-3">{title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
              Type your institute’s name, pick one of 10 languages and your phone dials. A Telleo agent picks up as your
              institute’s admission counsellor, so you hear exactly what an enquiring parent would. About a minute, no sign-up.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/try-ai-call/" className="btn btn-primary btn-lg" data-track="try_ai_call_cta">
                Try a live AI call <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${TEST_LINE}`} className="btn btn-ghost-dark btn-lg" data-track="call_test_line">
                <PhoneCall className="h-4 w-4 text-brand" /> Or just call {TEST_LINE_DISPLAY}
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-400">Pick a language to start</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Languages you can try">
              {LANGUAGES.map((l) => (
                <li key={l.code}>
                  <Link
                    href={`/try-ai-call/?lang=${l.code}`}
                    className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 transition hover:border-brand hover:bg-brand/15"
                    data-track="try_ai_call_lang"
                  >
                    <span lang={LANG_TAG[l.code]} className="text-lg font-bold leading-tight text-white">{l.nativeLabel}</span>
                    <span className="text-xs text-slate-400">{l.nativeLabel !== l.label ? l.label : "Live demo"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
