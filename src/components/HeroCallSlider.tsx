"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Languages, Pause, Play, ShieldCheck } from "lucide-react";
import { track } from "@/lib/track";
import { LANGUAGES } from "@/lib/aiDemoCall";
import { REAL_CALLS } from "@/content/realCalls";

/** The moment each real call opens on, with a headline for it. */
const PICKS = [
  { slug: "admissions-grandmother-hindi", from: 217, tab: "Hindi", hook: "“Fees तो बहुत है।” The AI offers a lower-cost course." },
  { slug: "english-to-hindi-switch", from: 84, tab: "English → Hindi", hook: "The caller asks for Hindi. The AI switches." },
  { slug: "real-estate-owner-hinglish", from: 106, tab: "Hinglish", hook: "“Why would I talk to a human?” It still books the demo." },
  { slug: "crm-demo-booking-english", from: 43, tab: "English", hook: "An impatient caller. The AI stays calm and books." },
  { slug: "admissions-father-hinglish", from: 246, tab: "Parent call", hook: "It doesn't know the date, so it doesn't guess." },
].map((p) => {
  const call = REAL_CALLS.find((c) => c.slug === p.slug);
  if (!call) throw new Error(`Unknown recording ${p.slug}`);
  return { ...p, call };
});

const TRY_SLIDE = PICKS.length;
const COUNT = PICKS.length + 1;
const AUTO_MS = 6000;
const BARS = [10, 20, 30, 16, 34, 24, 12, 28, 38, 18, 30, 22, 14, 32, 20, 36, 16, 26, 12, 24, 34, 18, 28, 14];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const beeped = (s: string) => s.replace(/\[(?:name|email|phone|number|place)\]/g, "(beep)");

/** Home page hero: real recorded calls as slides, then a slide that opens /try-ai-call/ in a chosen language. */
export function HeroCallSlider() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [playing, setPlaying] = useState(false);
  /** null until this slide is first played: the captions then preview its best moment. */
  const [t, setT] = useState<number | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const pick = i < TRY_SLIDE ? PICKS[i] : null;

  const go = (n: number, byUser = true) => {
    audio.current?.pause();
    setT(null);
    setPlaying(false);
    setI((n + COUNT) % COUNT);
    if (byUser) setAuto(false);
  };

  useEffect(() => {
    if (!auto || hover || playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go(i + 1, false), AUTO_MS);
    return () => clearTimeout(id);
  }, [auto, hover, playing, i]);

  // Keep the active tab visible in its row, never scrolling the page.
  useEffect(() => {
    const row = tabs.current;
    const el = row?.children[i] as HTMLElement | undefined;
    if (row && el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);

  const start = (at: number) => {
    const a = audio.current;
    if (!a || !pick) return;
    setAuto(false);
    document.querySelectorAll("audio").forEach((x) => x !== a && x.pause());
    a.currentTime = at;
    setT(at);
    if (a.paused) {
      a.play().catch(() => setPlaying(false));
      track("play_real_call", { call: pick.slug, place: "hero" });
    }
  };
  const toggle = () => {
    if (playing) audio.current?.pause();
    else if (pick) start(t ?? pick.from);
  };

  const turns = pick?.call.turns ?? [];
  const firstPreview = pick ? turns.findIndex((x) => x.t >= pick.from) : 0;
  const active = t === null ? firstPreview + 1 : Math.max(0, turns.reduce((k, x, n) => (x.t <= t + 0.05 ? n : k), 0));
  const shown = turns.slice(Math.max(0, active - 1), active + 1);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Real Telleo call recordings"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onTouchStart={(e) => {
        touchX.current = (e.target as HTMLElement).closest("input, [data-noswipe]") ? null : e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const d = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
      }}
    >
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand/10 blur-2xl" aria-hidden />
      <div className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-ink-2 shadow-[0_40px_120px_-40px_rgba(20,196,124,0.45)]">
        <div className="flex items-center justify-between gap-3 px-5 pt-4">
          <p className="flex items-center gap-2 text-sm font-bold text-white">
            <span className="h-2 w-2 rounded-full bg-rose" aria-hidden /> Real AI calls. Press play.
          </p>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous call" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-slate-200 transition hover:border-brand hover:text-white"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next call" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-slate-200 transition hover:border-brand hover:text-white"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>

        <div ref={tabs} data-noswipe className="no-scrollbar relative mt-3 flex gap-1.5 overflow-x-auto px-5 pb-4">
          {[...PICKS.map((p) => p.tab), "Your language"].map((label, n) => (
            <button
              key={label}
              type="button"
              aria-pressed={n === i}
              onClick={() => go(n)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${n === i ? "bg-brand text-ink" : "bg-white/[0.07] text-slate-300 hover:bg-white/15"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="h-[25.5rem] border-t border-white/10 sm:h-[23.5rem]">
          {pick ? (
            <div key={pick.slug} className="flex h-full animate-rise flex-col p-5">
              <p className="text-xs font-semibold text-brand-300">{pick.call.industry} · {pick.call.outcome}</p>
              <p className="mt-1.5 min-h-[3.5rem] text-xl font-extrabold leading-snug text-white">{pick.hook}</p>

              <div className="mt-3 flex items-center gap-4">
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={playing ? "Pause the recording" : `Play the recording: ${pick.call.title}`}
                  className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-brand text-ink transition hover:bg-brand-300"
                >
                  {!playing && <span className="pointer-events-none absolute inset-0 animate-ring rounded-full bg-brand/40" aria-hidden />}
                  {playing ? <Pause className="relative h-7 w-7" /> : <Play className="relative h-7 w-7 translate-x-[2px]" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex h-9 items-center justify-between overflow-hidden" aria-hidden>
                    {BARS.map((h, n) => (
                      <span
                        key={n}
                        className={`w-[3px] shrink-0 rounded-full ${playing ? "animate-wave bg-brand" : "bg-brand/50"}`}
                        style={{ height: h, animationDelay: `${(n % 7) * 0.11}s` }}
                      />
                    ))}
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={pick.call.secs}
                      step={0.1}
                      value={Math.min(t ?? pick.from, pick.call.secs)}
                      onChange={(e) => start(Number(e.target.value))}
                      aria-label="Seek"
                      className="h-1 min-w-0 flex-1 cursor-pointer accent-[#14c47c]"
                    />
                    <span className="font-mono text-xs text-slate-400">{mmss(t ?? pick.from)} / {mmss(pick.call.secs)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden" lang={pick.call.lang}>
                {shown.map((x) => (
                  <div key={x.t} className={`max-w-[92%] rounded-2xl px-3.5 py-2 text-[0.88rem] leading-snug ${x.who === "agent" ? "self-start rounded-tl-md bg-white/[0.07] text-slate-100" : "self-end rounded-tr-md bg-brand/20 text-white"}`}>
                    <span className="sr-only">{x.who === "agent" ? "AI agent: " : "Caller: "}</span>
                    <span className="line-clamp-2">{beeped(x.text)}</span>
                    {x.en && <span lang="en" className="mt-0.5 line-clamp-1 text-xs italic text-slate-400">{beeped(x.en)}</span>}
                  </div>
                ))}
              </div>
              <audio
                ref={audio}
                src={pick.call.src}
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => { setPlaying(false); setT(null); }}
                onTimeUpdate={(e) => { if (!e.currentTarget.paused) setT(e.currentTarget.currentTime); }}
              />
            </div>
          ) : (
            <div className="flex h-full animate-rise flex-col p-5">
              <p className="flex items-center gap-2 text-xs font-semibold text-brand-300"><Languages className="h-4 w-4" /> Free live call, about a minute</p>
              <p className="mt-1.5 text-xl font-extrabold leading-snug text-white">Now hear it in your language, on your own phone.</p>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <Link href={`/try-ai-call/?lang=${l.code}`} data-track="try_ai_call_hero_lang" className="block rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 transition hover:border-brand hover:bg-brand/15">
                      <span className="block font-bold leading-tight text-white">{l.nativeLabel}</span>
                      {l.nativeLabel !== l.label && <span className="block text-xs leading-tight text-slate-400">{l.label}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand" /> Personal details beeped</span>
          <Link href="/call-recordings/" className="inline-flex shrink-0 items-center gap-1 font-semibold text-white hover:text-brand-300">All recordings <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </div>
    </div>
  );
}
